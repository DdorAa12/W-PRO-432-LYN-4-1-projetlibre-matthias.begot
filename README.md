<h1>Projet libre : Simulation du corp humain</h1>

<h2>Ce repositories contient :</h2>

  <ul>
    <li>Le coeur du projet sous unity C#</li>
    <li>L'API python django</li>
    <li>Le site vitrine React js</li>
  </ul>
<br><br><br>

<h1>Coeur unity</h1>
<p>Le logiciel, développé sous Unity, propose une modélisation 3D interactive et détaillée du corps humain à des fins pédagogiques. Il permet aux étudiants, professionnels de santé et amateurs d’explorer, manipuler et visualiser l’anatomie humaine, d’accéder à des animations physiologiques et de simuler des pathologies. Grâce à différents modes (apprentissage, examen), l’utilisateur peut adapter son expérience à ses besoins : sélection de couches anatomiques, QCM interactifs, manipulation et visualisation de chaques éléments. 
Le projet démarre avec un POC centré sur la cuisse, intégrant toutes ces fonctionnalités pour valider l’efficacité de l’approche avant une extension à l’ensemble du corps.</p>

<br><br><br>
<h1>API</h1>
<p>Cette API permet de gérer des QCM (questions à choix multiples) pour des examens de médecine : création et import de QCM au format CSV ou Excel, navigation question par question pour passer un examen, enregistrement des réponses et des résultats, consultation des scores et statistiques personnelles. Elle propose également une authentification par JWT et une documentation via Swagger UI.</p>

<h2>Comment lancer l'api ? À la racine du dossier /api :</h2><br>

    Créer le .env en se basant sur le .env.exemple
    run : docker-compose up -d
    go to : http://localhost:8000/api/schema/swagger-ui/#/


<br><br><br>
<h1>Site vitrine</h1>
<p>Le site vitrine, développé en React, présente le projet de façon claire et accessible. Il permet aux utilisateurs de découvrir les fonctionnalités de la plateforme, de créer un compte ou de se connecter, et de télécharger directement le logiciel Unity au format .exe.</p>

<h2>Comment lancer le site vitrine ? À la racine du dossier /client :</h2>

    run : npm install
    run : npm run dev
    go to : http://localhost:5173/
