# Conteneur OpenPLC pédagogique

Ce conteneur est un runtime OT léger écrit en Python. Il ne remplace pas un contrôleur industriel certifié.

## Fonctionnalités

- serveur Modbus TCP sur le port 502 ;
- API HTTP sur le port 8080 ;
- publication MQTT des trois tags ;
- simulation autonome de l’usine générique.

## Tags

| Tag | Registre Modbus | Topic MQTT |
|---|---:|---|
| tank_level | 40001 | usine/tank_level |
| flow_rate | 40002 | usine/flow_rate |
| pump_state | 40003 | usine/pump_state |

## API

```text
GET  /health
GET  /api/status
POST /api/control/pump
```

Exemple de démarrage de pompe :

```bash
curl -X POST http://127.0.0.1:8080/api/control/pump \
  -H 'Content-Type: application/json' \
  -d '{"pump_state":1}'
```

## Limites

- pas de contrôle Safety ;
- pas de certification IEC 61131 ;
- pas de fichier PLC réel ;
- pas d’authentification ;
- pas de chiffrement Modbus ;
- simulation logique uniquement.
