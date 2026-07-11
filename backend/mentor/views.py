import re
import asyncio
import cognee
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import CareerProfile, Certificate
from .serializers import CareerProfileSerializer


def run_async(coro):
    return asyncio.run(coro)


@api_view(['GET'])
def health_check(request):
    return Response({"status": "Backend is running"})


@api_view(['POST'])
def submit_career_data(request):
    profile = CareerProfile.objects.create(
        resume=request.FILES.get('resume'),
        linkedin_url=request.data.get('linkedin_url', ''),
        linkedin_about=request.data.get('linkedin_about', ''),
        github_username=request.data.get('github_username', ''),
        github_url=request.data.get('github_url', ''),
    )

    dataset_name = f"profile_{profile.id}"

    if profile.resume:
        run_async(cognee.remember(profile.resume.path, dataset_name=dataset_name))

    if profile.linkedin_about:
        run_async(cognee.remember(profile.linkedin_about, dataset_name=dataset_name))

    if profile.github_username:
        run_async(cognee.remember(
            f"GitHub username: {profile.github_username}, profile: {profile.github_url}",
            dataset_name=dataset_name
        ))

    for cert_file in request.FILES.getlist('certificates'):
        cert = Certificate.objects.create(profile=profile, file=cert_file)
        run_async(cognee.remember(cert.file.path, dataset_name=dataset_name))

    serializer = CareerProfileSerializer(profile)

    return Response({
        "status": "success",
        "memoryId": profile.id,
        "profile": serializer.data,
    })


@api_view(['POST'])
def chat_message(request):
    message = request.data.get('message', '')
    profile_id = request.data.get('profile_id')

    if not message or not profile_id:
        return Response({"error": "message and profile_id are required"}, status=400)

    dataset_name = f"profile_{profile_id}"

    try:
        results = run_async(cognee.recall(
            query_text=message,
            datasets=[dataset_name],
        ))
    except Exception:
        return Response({
            "text": "I don't have any information for this profile yet — try uploading your resume first.",
            "sources": [],
        })

    if results and len(results) > 0:
        reply_text = results[0].text
    else:
        reply_text = "I don't have enough information yet — try uploading your resume first."

    return Response({
        "text": reply_text,
        "sources": [dataset_name],
    })

@api_view(['GET'])
def profile_summary(request):
    profile_id = request.GET.get('profile_id')

    if not profile_id:
        return Response({"error": "profile_id query parameter is required"}, status=400)

    try:
        profile = CareerProfile.objects.get(id=profile_id)
    except CareerProfile.DoesNotExist:
        return Response({"error": "Profile not found"}, status=404)

    dataset_name = f"profile_{profile.id}"

    fields_filled = sum([
        bool(profile.resume),
        bool(profile.linkedin_url),
        bool(profile.github_url),
        profile.certificates.exists(),
    ])
    completeness = int((fields_filled / 4) * 100)


    skills_results = run_async(cognee.recall(
        query_text="List only this person's top 5 technical skills as a comma-separated list. No explanation, no preamble, just the skill names separated by commas.",
        datasets=[dataset_name],
    ))

    if skills_results and len(skills_results) > 0:
        skills_text = skills_results[0].text
    else:
        skills_text = ""

    # Remove markdown bullets, asterisks, and newlines
    cleaned_text = re.sub(r'[\*\n]', ' ', skills_text)
    # Remove common preamble phrases
    cleaned_text = re.sub(r'(?i)based on.*?:', '', cleaned_text)

    top_skills = [skill.strip(" .") for skill in cleaned_text.split(",") if skill.strip(" .")][:5]

    return Response({
        "name": profile.github_username or "Career Explorer",
        "targetRole": "Aspiring Software Engineer",
        "topSkills": top_skills if top_skills else ["No skills detected yet"],
        "completeness": completeness,
    })