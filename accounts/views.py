from rest_framework import generics, permissions
from .serializers import RegisterSerializer
from .models import User

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    # This view is public so anyone can join
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer