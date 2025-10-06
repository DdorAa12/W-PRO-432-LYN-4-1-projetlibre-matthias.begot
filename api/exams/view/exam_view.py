from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from ..model import QcmTitre, ExamResult


class ExamStartView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, titre_id, question_num):
        user = request.user
        titre = get_object_or_404(QcmTitre, id=titre_id)
        questions = list(titre.questions.order_by('id'))
        total_questions = len(questions)
        if question_num < 1 or question_num > total_questions:
            return Response({'error': 'Numéro de question invalide.'}, status=400)

        exam_session = request.session.get('exam_session', {
            'titre_id': titre_id,
            'responses': [],
        })

        user_answer = request.data.get('answer')
        if user_answer:
            current_q = questions[question_num - 1]
            is_correct = user_answer == current_q.reponse
            exam_session['responses'].append({
                'question_id': current_q.id,
                'answer': user_answer,
                'is_correct': is_correct,
            })
            request.session['exam_session'] = exam_session

        q = questions[question_num - 1]
        return Response({
            'question_id': q.id,
            'question': q.question,
            'reponses': {
                'A': q.reponse_a,
                'B': q.reponse_b,
                'C': q.reponse_c,
                'D': q.reponse_d,
                'E': q.reponse_e,
            },
            'next_url': f"/exam/start/{titre_id}/end/" if question_num == total_questions else f"/exam/start/{titre_id}/{question_num + 1}/",
            'is_last': question_num == total_questions,
        })


class ExamEndView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, titre_id):
        user = request.user
        titre = get_object_or_404(QcmTitre, id=titre_id)
        questions = list(titre.questions.order_by('id'))
        total_questions = len(questions)

        exam_session = request.session.get('exam_session')
        if not exam_session or exam_session.get('titre_id') != titre_id:
            return Response({'error': "Session d'examen introuvable ou expirée."}, status=400)

        user_answer = request.data.get('answer')
        if not user_answer:
            return Response({'error': 'Réponse manquante.'}, status=400)
        last_q = questions[-1]
        is_correct = user_answer == last_q.reponse
        exam_session['responses'].append({
            'question_id': last_q.id,
            'answer': user_answer,
            'is_correct': is_correct,
        })

        responses = exam_session['responses']
        score = sum([1 for r in responses if r['is_correct']])
        ExamResult.objects.create(
            user=user,
            score=score,
            total_questions=total_questions,
            response_details=responses,
        )
        request.session.pop('exam_session', None)
        return Response({
            'message': "Examen terminé.",
            'score': f"{score}/{total_questions}",
            'percent': round(100 * score / total_questions, 1)
        })
