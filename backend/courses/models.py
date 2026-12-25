 
from django.db import models


class Course(models.Model):

    COMPETITION_CHOICES = [
        ('Low', 'Low'),
        ('Moderate', 'Moderate'),
        ('High', 'High'),
        ('Very High', 'Very High'),
    ]

    DEMAND_CHOICES = [
        ('Low', 'Low'),
        ('Moderate', 'Moderate'),
        ('High', 'High'),
    ]

    name = models.CharField(max_length=200, unique=True)
    slug = models.SlugField(max_length=220, unique=True)
    degree = models.CharField(max_length=100)
    faculty = models.CharField(max_length=150)
    duration = models.CharField(max_length=100)

    overview = models.TextField()

    competition = models.CharField(
        max_length=20,
        choices=COMPETITION_CHOICES,
        default='Moderate'
    )

    demand = models.CharField(
        max_length=20,
        choices=DEMAND_CHOICES,
        default='Moderate'
    )

    is_published = models.BooleanField(default=False)

    universities = models.ManyToManyField(
        'University',
        related_name='courses',
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class University(models.Model):

    OWNERSHIP_CHOICES = [
        ('Federal', 'Federal'),
        ('State', 'State'),
        ('Private', 'Private'),
    ]

    name = models.CharField(max_length=200, unique=True)
    slug = models.SlugField(max_length=220, unique=True)

    state = models.CharField(max_length=100)
    location = models.CharField(max_length=200)

    ownership = models.CharField(
        max_length=20,
        choices=OWNERSHIP_CHOICES
    )

    website = models.URLField(blank=True)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class AdmissionRequirement(models.Model):

    STATUS_CHOICES = [
        ('Draft', 'Draft'),
        ('Pending', 'Pending Verification'),
        ('Verified', 'Verified'),
        ('Outdated', 'Outdated'),
    ]

    course = models.ForeignKey(
        Course,
        on_delete=models.CASCADE,
        related_name='admission_requirements'
    )

    university = models.ForeignKey(
        University,
        on_delete=models.CASCADE,
        related_name='admission_requirements'
    )

    admission_session = models.CharField(max_length=20)

    jamb_subjects = models.JSONField(default=list)

    olevel_subjects = models.JSONField(default=list)

    minimum_olevel_credits = models.PositiveSmallIntegerField(default=5)

    additional_requirements = models.TextField(blank=True)

    source_name = models.CharField(max_length=200, blank=True)

    source_url = models.URLField(blank=True)

    verification_status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Draft'
    )

    verified_at = models.DateTimeField(null=True, blank=True)

    last_checked_at = models.DateTimeField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['course', 'university', 'admission_session'],
                name='unique_course_university_session'
            )
        ]

    def __str__(self):
        return f"{self.course.name} - {self.university.name} ({self.admission_session})"
