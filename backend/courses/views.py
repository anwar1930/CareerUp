from django.db.models import Q
from rest_framework import viewsets
from .models import Course, University, AdmissionRequirement
from .serializers import (
    CourseSerializer,
    UniversitySerializer,
    AdmissionRequirementSerializer,
)


class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = (
        Course.objects.filter(is_published=True)
        .prefetch_related('universities', 'admission_requirements__university')
        .order_by('name')
    )
    serializer_class = CourseSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        queryset = super().get_queryset()
        params = self.request.query_params

        search = params.get('search', '').strip()
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search)
                | Q(degree__icontains=search)
                | Q(faculty__icontains=search)
                | Q(overview__icontains=search)
            )

        faculty = params.get('faculty', '').strip()
        if faculty and faculty.lower() != 'all':
            queryset = queryset.filter(faculty__icontains=faculty)

        competition = params.get('competition', '').strip()
        if competition and competition.lower() != 'all':
            queryset = queryset.filter(competition__iexact=competition)

        university = params.get('university', '').strip()
        if university and university.lower() != 'all':
            uni_filter = (
                Q(universities__slug__iexact=university, universities__is_active=True)
                | Q(
                    admission_requirements__university__slug__iexact=university,
                    admission_requirements__university__is_active=True,
                    admission_requirements__verification_status='Verified',
                )
            )
            if university.isdigit():
                uni_id = int(university)
                uni_filter |= (
                    Q(universities__id=uni_id, universities__is_active=True)
                    | Q(
                        admission_requirements__university__id=uni_id,
                        admission_requirements__university__is_active=True,
                        admission_requirements__verification_status='Verified',
                    )
                )
            queryset = queryset.filter(uni_filter).distinct()

        return queryset


class UniversityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = University.objects.filter(is_active=True).order_by('name')
    serializer_class = UniversitySerializer
    lookup_field = 'slug'


class AdmissionRequirementViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = (
        AdmissionRequirement.objects.filter(
            verification_status='Verified',
            course__is_published=True,
            university__is_active=True,
        )
        .select_related('course', 'university')
        .order_by('university__name', '-admission_session')
    )
    serializer_class = AdmissionRequirementSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        params = self.request.query_params

        course = params.get('course', '').strip()
        if course:
            if course.isdigit():
                queryset = queryset.filter(course_id=int(course))
            else:
                queryset = queryset.filter(course__slug__iexact=course)

        university = params.get('university', '').strip()
        if university:
            if university.isdigit():
                queryset = queryset.filter(university_id=int(university))
            else:
                queryset = queryset.filter(university__slug__iexact=university)

        session = params.get('session', '').strip()
        if session:
            queryset = queryset.filter(admission_session__iexact=session)

        return queryset
