from rest_framework import serializers
from .models import Store

class StoreSerializer(serializers.ModelSerializer):
    owner_email = serializers.ReadOnlyField(source='owner.email')

    class Meta:
        model = Store
        fields = ['id', 'owner_email', 'name', 'description', 'address', 'city_district', 'logo', 'is_verified']
        read_only_fields = ['is_verified'] # Vendors can't verify themselves!