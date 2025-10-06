from django.views import View
from django.shortcuts import render
from django.urls import reverse

class QcmUploadPage(View):
    permission_classes = []
    def get(self, request):
        # Render la page avec le formulaire d’upload
        return render(request, 'qcm_upload.html', {
            'api_url': reverse('qcm'),
        })
