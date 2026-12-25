from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    CourseViewSet,
    UniversityViewSet,
    AdmissionRequirementViewSet
)

router = DefaultRouter()

router.register('courses', CourseViewSet)
router.register('universities', UniversityViewSet)
router.register('requirements', AdmissionRequirementViewSet)

urlpatterns = [
    path('', include(router.urls)),
]