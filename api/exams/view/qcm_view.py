import pandas as pd
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404, render
from ..model import QcmModel, QcmTitre
from ..serializer import QcmSerializer

class QcmView(APIView):
    permission_classes = []

    def get(self, request):
        questions = QcmModel.objects.all()
        serializer = QcmSerializer(questions, many=True)
        return Response(serializer.data)

    def post(self, request):
        """
        Ajoute des questions à partir d'un fichier xlsx ou csv + titre QCM.
        """
        file = request.FILES.get('file')
        titre_str = request.data.get('titre', '').strip()
        if not file or not titre_str:
            return Response({"error": "Fichier ou titre manquant."}, status=400)

        try:
            filename = file.name.lower()
            if filename.endswith('.csv'):
                df = pd.read_csv(file, encoding='utf-8')
            elif filename.endswith('.xlsx'):
                df = pd.read_excel(file)
            else:
                return Response({"error": "Le format de fichier n'est pas pris en charge (xlsx ou csv attendu)."}, status=400)

            titre_obj, _ = QcmTitre.objects.get_or_create(titre=titre_str)

            existing_questions = set(
                QcmModel.objects.filter(titre=titre_obj).values_list('question', flat=True)
            )

            # Modifiez ici les colonnes du fichier d'input pour l'upload qcm :
            objs = [
                QcmModel(
                    titre=titre_obj,
                    question=row['Question'],
                    reponse_a=row['Réponse A'],
                    reponse_b=row['Réponse B'],
                    reponse_c=row['Réponse C'],
                    reponse_d=row['Réponse D'],
                    reponse_e=row['Réponse E'],
                    reponse=row['Réponse'],
                )
                for _, row in df.iterrows()
                if row['Question'] not in existing_questions
            ]
            QcmModel.objects.bulk_create(objs)
            return render(request, 'qcm_upload_success.html')

        except Exception as e:
            return Response({"error": str(e)}, status=400)

    def put(self, request, pk=None):
        if not pk:
            return Response({"error": "L'ID (pk) de la question est requis."}, status=400)
        instance = get_object_or_404(QcmModel, pk=pk)
        serializer = QcmSerializer(instance, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)

    def delete(self, request, pk=None):
        if not pk:
            return Response({"error": "L'ID (pk) de la question est requis."}, status=400)
        instance = get_object_or_404(QcmModel, id=pk)
        instance.delete()
        return Response(status=204)
