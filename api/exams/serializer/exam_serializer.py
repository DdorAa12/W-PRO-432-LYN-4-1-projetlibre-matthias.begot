from rest_framework import serializers
from exams.model.exam_model import ExamResult


class ExamResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamResult
        fields = ['id', 'user', 'exam_date', 'score', 'total_questions', 'response_details']
        read_only_fields = ['user']
