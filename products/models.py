from django.db import models
from django.conf import settings

class Product(models.Model):
    CATEGORY_CHOICES = [
        ('electronics', 'Electronics'),
        ('jewelry', 'Jewelry'),
        ('home', 'Home Decor'),
        ('toys', 'Toys'),
        ('luxury', 'Luxury'),
    ]

    vendor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='products')
    title = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='products/')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='luxury')
    
    # 📱 Add the contact field
    phone_number = models.CharField(max_length=20, default="+993") 
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title