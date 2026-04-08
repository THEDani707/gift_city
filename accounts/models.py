from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = "ADMIN", "Admin"
        VENDOR = "VENDOR", "Vendor"
        CUSTOMER = "CUSTOMER", "Customer"

    base_role = Role.ADMIN
    role = models.CharField(max_length=50, choices=Role.choices)
    phone_number = models.CharField(max_length=15, blank=True)

    def save(self, *args, **kwargs):
        # Only set a default role if the user doesn't have one yet
        if not self.role:
            self.role = self.Role.CUSTOMER # Or whatever you want the default to be
        return super().save(*args, **kwargs)