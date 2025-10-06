#!/bin/sh

echo "Attente de la disponibilité de la base de données..."
while ! nc -z db 5432; do
  sleep 0.1
done
echo "Base de données disponible!"

echo "Création des migrations..."
python manage.py makemigrations

echo "Exécution des migrations..."
python manage.py migrate

if [ "$IN_PROD" = "True" ]; then
    echo "Mode Production"
    exec gunicorn deepBack.wsgi:application --bind 0.0.0.0:$PORT
else
    echo "Mode Développement"
    exec python manage.py runserver 0.0.0.0:$PORT
fi
