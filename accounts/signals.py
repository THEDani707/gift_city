from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import User
from shops.models import Store

@receiver(post_save, sender=User)
def create_vendor_store(sender, instance, created, **kwargs):
    # Print to your terminal so you can see if the signal even starts!
    if created:
        print(f"DEBUG: New User created: {instance.username} with role: {instance.role}")
        
        if instance.role == User.Role.VENDOR:
            Store.objects.get_or_create(owner=instance, name=f"{instance.username}'s Gift Shop")
            print(f"DEBUG: Store created for {instance.username}")