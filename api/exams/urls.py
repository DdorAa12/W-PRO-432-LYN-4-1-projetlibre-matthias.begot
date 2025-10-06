from django.urls import path
from .view import (
    ExamResultView,
    ExamResultDetailView,
    ExamStatsView,
    QcmView,
    QcmUploadPage,
    QcmQuestionsListView,
    QcmTitreListView,
    ExamStartView,
    ExamEndView
)

urlpatterns = [
    path('exam/start/<int:titre_id>/<int:question_num>/', ExamStartView.as_view(), name='exam_start'),
    path('exam/start/<int:titre_id>/end/', ExamEndView.as_view(), name='exam_end'),
    path('exam-results/', ExamResultView.as_view(), name='exam-results'),
    path('exam-results/<int:id>/', ExamResultDetailView.as_view(), name='exam-result-detail'),
    path('exam-stats/', ExamStatsView.as_view(), name='exam-stats'),
    path('qcm/', QcmView.as_view(), name='qcm'),
    path('qcm/<int:pk>/', QcmView.as_view(), name='qcm-detail'),
    path('qcm/upload/', QcmUploadPage.as_view(), name='qcm_upload'),
    path('qcm/list/', QcmTitreListView.as_view(), name='qcm_titre_list'),
    path('qcm/list/<int:titre_id>/', QcmQuestionsListView.as_view(), name='qcm_questions_list'),
]
