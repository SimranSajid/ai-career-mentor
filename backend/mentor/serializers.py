from rest_framework import serializers
from .models import CareerProfile, Certificate

class CertificateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certificate
        fields = ['id', 'file']


class CareerProfileSerializer(serializers.ModelSerializer):
    certificates = CertificateSerializer(many=True, read_only=True)

    class Meta:
        model = CareerProfile
        fields = ['id', 'resume', 'linkedin_url', 'linkedin_about',
                  'github_username', 'github_url', 'certificates', 'created_at']