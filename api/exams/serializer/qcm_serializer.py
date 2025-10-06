from rest_framework import serializers
from ..model import QcmModel, QcmTitre


class QcmTitreSerializer(serializers.ModelSerializer):
    class Meta:
        model = QcmTitre
        fields = ['id', 'titre']


class QcmSerializer(serializers.ModelSerializer):
    titre = QcmTitreSerializer(read_only=True)
    titre_id = serializers.PrimaryKeyRelatedField(
        queryset=QcmTitre.objects.all(), source="titre", write_only=True
    )

    class Meta:
        model = QcmModel
        fields = [
            'id', 'titre', 'titre_id', 'question',
            'reponse_a', 'reponse_b', 'reponse_c', 'reponse_d', 'reponse_e', 'reponse'
        ]
