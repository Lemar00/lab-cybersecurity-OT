# Contribuer au laboratoire

## Objectif

Ce dépôt est adapté pour un cours de Master 2 Cybersécurité. Les contributions doivent conserver Docker Compose, quatre conteneurs maximum, aucune dépendance Cloud obligatoire et une documentation française.

## Branches

```bash
git switch -c feature/nom-de-la-modification
```

Ne pas modifier directement `main` ou `cours-m2` lors d’une contribution isolée.

## Vérifications

```bash
git diff
git status
docker compose config
./scripts/test.sh
```

## Python

```bash
python3 -m pip install -r requirements.txt
python3 -m pip install -r requirements-dev.txt
pytest
black --check .
flake8 .
mypy .
ruff check .
```

## Sécurité

Ne pas ajouter de mot de passe réel, clé privée réelle, certificat réel, secret Cloud, token ou adresse externe.

Ne pas ajouter de script destiné à une attaque contre un système réel ou à une utilisation en production.

## Licence

Toutes les contributions sont effectuées sous la licence MIT du dépôt.
