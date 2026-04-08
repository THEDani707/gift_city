from django.db import models
from django.conf import settings

class Store(models.Model):
    # Link to the Custom User we created
    owner = models.OneToOneField(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='store'
    )
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    
    # "Gift City" specific data
    address = models.CharField(max_length=500)
    city_district = models.CharField(max_length=100) # e.g., 'North Sector', 'Downtown'
    
    logo = models.ImageField(upload_to='store_logos/', null=True, blank=True)
    is_verified = models.BooleanField(default=False) # You approve them first
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name