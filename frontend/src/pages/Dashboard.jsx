import { useState } from "react"
import { useNavigate } from "react-router-dom"
import UploadCard from "../components/dashboard/UploadCard"
import LinkedInCard from "../components/dashboard/LinkedInCard"
import GitHubCard from "../components/dashboard/GitHubCard"
import PrimaryButton from "../components/common/PrimaryButton"
import { submitCareerData } from "../mock/mockApi"

function Dashboard() {
  const navigate = useNavigate()

  const [resumeFiles, setResumeFiles] = useState([])
  const [certificateFiles, setCertificateFiles] = useState([])
  const [linkedInData, setLinkedInData] = useState({ url: "", about: "" })
  const [githubData, setGithubData] = useState({ username: "", url: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)

    const formData = new FormData()

    if (resumeFiles[0]) {
      formData.append("resume", resumeFiles[0])
    }

    certificateFiles.forEach((file) => {
      formData.append("certificates", file)
    })

    formData.append("linkedin_url", linkedInData.url)
    formData.append("linkedin_about", linkedInData.about)
    formData.append("github_username", githubData.username)
    formData.append("github_url", githubData.url)

    try {
      const result = await submitCareerData(formData)
      setIsSubmitting(false)
      navigate("/processing", { state: { profileId: result.memoryId } })
    } catch (error) {
      setIsSubmitting(false)
      alert("Something went wrong submitting your data. Please check that the backend server is running and try again.")
    }
  }

  return (
    <div className="min-h-screen bg-base text-light py-12 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
        <h1 className="text-3xl md:text-4xl font-bold text-center">
          AI Career Mentor Dashboard
        </h1>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <UploadCard
            title="Resume"
            acceptedFormats=".pdf,.doc,.docx"
            multiple={false}
            onFilesChange={setResumeFiles}
          />

          <UploadCard
            title="Certificates"
            acceptedFormats=".pdf,.png,.jpg,.jpeg"
            multiple={true}
            onFilesChange={setCertificateFiles}
          />

          <LinkedInCard onDataChange={setLinkedInData} />

          <GitHubCard onDataChange={setGithubData} />
        </div>

        <PrimaryButton onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "SUBMIT"}
        </PrimaryButton>
      </div>
    </div>
  )
}

export default Dashboard