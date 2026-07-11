from django.db import models

class CareerProfile(models.Model):
    resume = models.FileField(upload_to='resumes/', null=True, blank=True)
    linkedin_url = models.URLField(blank=True)
    linkedin_about = models.TextField(blank=True)
    github_username = models.CharField(max_length=100, blank=True)
    github_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Profile #{self.id} ({self.github_username or 'unnamed'})"


class Certificate(models.Model):
    profile = models.ForeignKey(CareerProfile, related_name='certificates', on_delete=models.CASCADE)
    file = models.FileField(upload_to='certificates/')

    def __str__(self):
        return self.file.name