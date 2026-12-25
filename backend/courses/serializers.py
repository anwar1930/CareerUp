from rest_framework import serializers
from .models import Course, University, AdmissionRequirement


class UniversitySerializer(serializers.ModelSerializer):

    class Meta:
        model = University
        fields = '__all__'


class CourseSerializer(serializers.ModelSerializer):
    universities = serializers.SerializerMethodField()
    jamb_subjects_preview = serializers.SerializerMethodField()
    verified_requirements_count = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = '__all__'

    def _get_verified_requirements(self, obj):
        return [
            req for req in obj.admission_requirements.all()
            if req.verification_status == 'Verified' and req.university.is_active
        ]

    def get_universities(self, obj):
        # Combine active universities linked directly (M2M) and via verified requirements.
        unis_by_id = {}
        for uni in obj.universities.all():
            if uni.is_active:
                unis_by_id[uni.id] = uni
        for req in self._get_verified_requirements(obj):
            if req.university.is_active:
                unis_by_id[req.university.id] = req.university

        sorted_unis = sorted(unis_by_id.values(), key=lambda u: u.name.lower())
        return [
            {
                'id': uni.id,
                'name': uni.name,
                'slug': uni.slug,
                'state': uni.state,
                'location': uni.location,
                'ownership': uni.ownership,
                'website': uni.website,
            }
            for uni in sorted_unis
        ]

    def get_jamb_subjects_preview(self, obj):
        subjects = []
        seen = set()
        for req in self._get_verified_requirements(obj):
            if isinstance(req.jamb_subjects, list):
                for subject in req.jamb_subjects:
                    text = str(subject).strip()
                    key = text.lower()
                    if text and key not in seen:
                        seen.add(key)
                        subjects.append(text)
        return subjects

    def get_verified_requirements_count(self, obj):
        return len(self._get_verified_requirements(obj))


class AdmissionRequirementSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(source='course.name', read_only=True)
    course_slug = serializers.CharField(source='course.slug', read_only=True)
    university_details = serializers.SerializerMethodField()

    class Meta:
        model = AdmissionRequirement
        fields = '__all__'

    def get_university_details(self, obj):
        uni = obj.university
        return {
            'id': uni.id,
            'name': uni.name,
            'slug': uni.slug,
            'state': uni.state,
            'location': uni.location,
            'ownership': uni.ownership,
            'website': uni.website,
        }
