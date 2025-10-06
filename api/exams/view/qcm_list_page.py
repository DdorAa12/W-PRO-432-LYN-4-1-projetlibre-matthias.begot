from django.views import View
from django.shortcuts import render, get_object_or_404
from ..model import QcmTitre
from django.db import models

class QcmTitreListView(View):
    def get(self, request):
        titres = QcmTitre.objects.all().annotate(nb_qcm=models.Count('questions'))
        return render(request, 'qcm_titre_list.html', {'titres': titres})

class QcmQuestionsListView(View):
    def get(self, request, titre_id):
        titre = get_object_or_404(QcmTitre, pk=titre_id)
        questions = titre.questions.all()
        return render(request, 'qcm_questions_list.html', {'titre': titre, 'questions': questions})
