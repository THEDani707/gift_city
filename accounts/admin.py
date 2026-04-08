from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

# This tells Django how to handle your specific User model in the dashboard
@admin.register(User)
class CustomUserAdmin(UserAdmin):
    # Add 'role' and 'phone_number' to the list of columns
    list_display = ['username', 'email', 'role', 'is_staff']
    
    # This allows you to edit the 'role' field when you click on a user
    fieldsets = UserAdmin.fieldsets + (
        ('Extra Info', {'fields': ('role', 'phone_number')}),
    )
    
    # This allows you to set the role when creating a new user via Admin
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Extra Info', {'fields': ('role', 'phone_number')}),
    )