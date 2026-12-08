# Changelog

Toutes les modifications notables de ce projet sont documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).
Ce projet utilise [Semantic Versioning](https://semver.org/lang/fr/).

## [1.0.0] - 2026-12-06 — version M2

### Added

- Branche pédagogique `cours-m2`.
- Conteneur OpenPLC léger avec simulateur Python.
- Tags `tank_level`, `flow_rate` et `pump_state`.
- Serveur Modbus TCP sur le port 502.
- Serveur OPC UA sur le port 4840.
- Courtier MQTT Mosquitto sur le port 1883.
- Conteneur Zeek pour la capture réseau.
- Réseau unique `usine-net` en `172.20.0.0/24`.
- Scripts de démarrage, arrêt, état, test et capture.
- Cibles Makefile pour le lancement et la maintenance.
- Documentation française pour Master 2 Cybersécurité.
- Exercices ouverts de comparaison des protocoles.
- Exercices de détection d’anomalies dans les logs Zeek.
- Exercice de conception d’une architecture sécurisée.

### Changed

- Recentrage du laboratoire sur les protocoles OT génériques.
- Remplacement des sous-réseaux du navire par un réseau unique.
- Remplacement des services spécifiques au méthanier par quatre conteneurs simples.

### Removed

- Modelica et FMI.
- OpenModelica.
- FUXA.
- Grafana.
- InfluxDB.
- Telegraf.
- Le simulateur 3D.
- Le Learning Portal.
- Le parcours Kubernetes/k3s par défaut.
- Les modèles physiques spécifiques au navire méthanier.

### Fixed

- Configuration initiale prévue pour démarrer en moins de cinq minutes.
- Adresses IP fixes pour faciliter les exercices réseau.
- Documentation séparée entre démarrage, architecture et dépannage.

### Security

- Le lab utilise uniquement des protocoles locaux.
- Les protocoles initialement actifs sont volontairement sans authentification.
- Le lab ne doit pas être exposé sur Internet.
- Le lab ne doit pas être utilisé contre des systèmes réels.
- Aucun secret ou identifiant de production n’est requis.
- Les scripts ne doivent pas être utilisés en production.
