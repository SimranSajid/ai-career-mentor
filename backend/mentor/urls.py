from django.urls import path
from . import views

urlpatterns = [
    path('health/', views.health_check),
    path('submit/', views.submit_career_data),
    path('chat/', views.chat_message),
    path('profile/', views.profile_summary),
]