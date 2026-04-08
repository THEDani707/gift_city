from django.contrib import admin
from .models import Store

@admin.register(Store)
class StoreAdmin(admin.ModelAdmin):
    # This controls what you see in the list view
    list_display = ['name', 'owner', 'city_district', 'is_verified', 'created_at']
    
    # This adds a sidebar filter for easy management
    list_filter = ['is_verified', 'city_district']
    
    # This allows you to search by shop name or owner's username
    search_fields = ['name', 'owner__username']