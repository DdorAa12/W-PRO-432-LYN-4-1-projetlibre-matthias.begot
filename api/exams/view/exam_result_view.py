from django.db.models import Avg
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from exams.serializer.exam_serializer import ExamResultSerializer
from rest_framework.response import Response


from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Avg, Max, Min, Sum, Count
from ..model import ExamResult, QcmTitre, QcmModel

class ExamStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        results = ExamResult.objects.filter(user=user)
        total_exams = results.count()
        average_score = results.aggregate(Avg('score'))['score__avg'] or 0
        best_score = results.aggregate(Max('score'))['score__max'] or 0
        worst_score = results.aggregate(Min('score'))['score__min'] or 0

        last_result = results.order_by('-exam_date').first()
        last_exam = {
            "date": last_result.exam_date.strftime("%Y-%m-%d %H:%M") if last_result else None,
            "score": last_result.score if last_result else None,
            "total_questions": last_result.total_questions if last_result else None,
        }

        titres = {}
        for r in results:
            if r.response_details and r.response_details:
                q_id = r.response_details[0]['question_id']
                qcm = QcmModel.objects.filter(id=q_id).first()
                titre = qcm.titre.titre if qcm else "Inconnu"
            else:
                titre = "Inconnu"
            if titre not in titres:
                titres[titre] = {"attempts": 0, "avg_score": 0, "scores": []}
            titres[titre]["attempts"] += 1
            titres[titre]["scores"].append(r.score)

        for t in titres:
            titres[t]["avg_score"] = round(sum(titres[t]["scores"]) / len(titres[t]["scores"]), 2)
            del titres[t]["scores"]

        total_right = 0
        total_questions = 0
        for r in results:
            for resp in r.response_details or []:
                total_questions += 1
                if resp.get('is_correct'):
                    total_right += 1
        percent_right = round(100 * total_right / total_questions, 1) if total_questions > 0 else None

        return Response({
            "total_exams": total_exams,
            "average_score": round(average_score, 2),
            "best_score": best_score,
            "worst_score": worst_score,
            "last_exam": last_exam,
            "success_rate_percent": percent_right,
            "stats_by_qcm": titres,
        })



class ExamResultView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        results = ExamResult.objects.filter(user=request.user)
        serializer = ExamResultSerializer(results, many=True)
        return Response(serializer.data)

    def post(self, request):
        data = request.data
        data['user'] = request.user.id
        serializer = ExamResultSerializer(data=data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ExamResultDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, id):
        try:
            result = ExamResult.objects.get(id=id, user=request.user)
        except ExamResult.DoesNotExist:
            return Response({'error': 'Result not found'}, status=status.HTTP_404_NOT_FOUND)

        serializer = ExamResultSerializer(result)
        return Response(serializer.data)

    def delete(self, request, id):
        try:
            result = ExamResult.objects.get(id=id, user=request.user)
        except ExamResult.DoesNotExist:
            return Response({'error': 'Result not found'}, status=status.HTTP_404_NOT_FOUND)

        result.delete()
        return Response({'message': 'Result deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
