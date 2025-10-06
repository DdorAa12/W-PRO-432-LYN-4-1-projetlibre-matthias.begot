from django.db import models


class QcmTitre(models.Model):
    titre = models.CharField(max_length=255, unique=True, default='')

    def __str__(self):
        return self.titre


class QcmModel(models.Model):
    titre = models.ForeignKey(QcmTitre, on_delete=models.CASCADE, related_name='questions')
    question = models.TextField()
    reponse_a = models.CharField(max_length=255)
    reponse_b = models.CharField(max_length=255)
    reponse_c = models.CharField(max_length=255)
    reponse_d = models.CharField(max_length=255)
    reponse_e = models.CharField(max_length=255)
    reponse = models.CharField(max_length=1, choices=[('A','A'),('B','B'),('C','C'),('D','D'),('E','E')], default='A')

    class Meta:
        unique_together = ('titre', 'question')

    def __str__(self):
        return f"{self.titre} | {self.question[:50]}"
