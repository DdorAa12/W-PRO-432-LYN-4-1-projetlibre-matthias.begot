Lancement locoal :
Créer le .env en se basant sur le .env.exemple puis :

    docker compose up -d

DOC : <br>

    swagger : http://localhost:8000/api/schema/swagger-ui/ 

Connexion DB : <br>

    PORT : 5436
    HOST : loaclhost
    USER : root
    PSWD : root

List des qcm : 
    
    http://localhost:8000/api/qcm/list/

Upload Qcm : 

    http://localhost:8000/api/qcm/upload/

Format fihcier upload csv et xlsx avec les colonnes suivante : 

    'Question' | 'Réponse A' | 'Réponse B' | 'Réponse C' | 'Réponse D' | 'Réponse E' | 'Réponse'

Pour modifier les colonnes du fichier csv de qcm pour l'upload : 
Go to : 

        /api/exams/view/qcm_view.py

modifiez ceci :
    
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
 
Start QCM session : 
    
    POST /api/exam/start/<titre_id>/1/
    (remplacez <titre_id> par l’ID du groupe de QCM désiré)

La reponse ressemblera à ceci :    
    
    {
    "question_id": 1,
    "question": "Quel est l’organe principal de la filtration du sang dans le corps humain ?",
    "reponses": {
        "A": "Le foie",
        "B": "Le cœur",
        "C": "Le rein",
        "D": "Le poumon",
        "E": "La rate"
    },
    "next_url": "/exam/start/1/2/",
    "is_last": false
    }

Il faut ensuite call "next_url" avec la réponse de la question 1 en body comme ceci :

    /api/exam/start/<titre_id>/2/
    
    body = {"answer": "B"}
    
La réponse à la dernière question du groupe de QCM reçoit et return : 

    Send : /api/exam/start/<titre_id>/end/
    body = {"answer": "B"}   

    receive :
    {
    "message": "Examen terminé.",
    "score": 0/9,
    "total_questions": 9
    }

