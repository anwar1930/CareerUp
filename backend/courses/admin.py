
from django.contrib import admin
from .models import Course, University, AdmissionRequirement


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('name', 'degree', 'faculty', 'competition', 'is_published')
    list_filter = ('is_published', 'competition', 'demand', 'faculty')
    search_fields = ('name', 'faculty')
    prepopulated_fields = {'slug': ('name',)}
    filter_horizontal = ('universities',)


@admin.register(University)
class UniversityAdmin(admin.ModelAdmin):
    list_display = ('name', 'state', 'ownership', 'is_active')
    list_filter = ('ownership', 'is_active', 'state')
    search_fields = ('name', 'state')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(AdmissionRequirement)
class AdmissionRequirementAdmin(admin.ModelAdmin):
    list_display = (
        'course',
        'university',
        'admission_session',
        'verification_status'
    )
    list_filter = ('verification_status', 'admission_session')
    search_fields = ('course__name', 'university__name')
