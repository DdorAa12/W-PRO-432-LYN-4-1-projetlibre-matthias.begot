from django.db import models
from users.models import User


class ExamResult(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='exam_results')
    exam_date = models.DateTimeField(auto_now_add=True)
    score = models.FloatField()
    total_questions = models.IntegerField()
    response_details = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
