SHELL := /bin/sh
COMPOSE := docker compose
VERSION := $(shell cat VERSION 2>/dev/null || echo "unknown")
SERVICE ?=

.PHONY: help start stop status test logs reset reset-yes shell capture clean version changelog

help:
	@printf "Lab OT générique — version %s\n\n" "$(VERSION)"
	@printf "Cibles disponibles:\n"
	@printf "  make help                   Afficher cette aide\n"
	@printf "  make start                  Construire et démarrer le lab\n"
	@printf "  make stop                   Arrêter le lab\n"
	@printf "  make status                 Afficher l'état Docker Compose\n"
	@printf "  make test                   Tester les protocoles et la connectivité\n"
	@printf "  make logs                   Afficher tous les journaux Docker\n"
	@printf "  make logs SERVICE=zeek      Afficher les journaux d'un service\n"
	@printf "  make reset                  Supprimer avec confirmation\n"
	@printf "  make reset-yes              Supprimer sans confirmation\n"
	@printf "  make shell SERVICE=hmi      Entrer dans un conteneur\n"
	@printf "  make capture                Capturer 60 secondes de trafic Zeek\n"
	@printf "  make clean                  Supprimer les fichiers temporaires locaux\n"
	@printf "  make version                Afficher la version du lab\n"
	@printf "  make changelog              Afficher le journal des modifications\n"

start:
	./scripts/start.sh

stop:
	./scripts/stop.sh

status:
	./scripts/status.sh

test:
	./scripts/test.sh

logs:
	@if [ -n "$(SERVICE)" ]; then \
		$(COMPOSE) logs --tail=200 --follow "$(SERVICE)"; \
	else \
		$(COMPOSE) logs --tail=200 --follow; \
	fi

reset:
	@printf "Cette opération supprime les conteneurs et tous les volumes du lab.\n"
	@read -r -p "Confirmer la remise à zéro ? [o/N] " answer; \
	case "$$answer" in o|O|y|Y|yes|YES|oui|OUI) $(MAKE) reset-yes ;; *) printf "Réinitialisation annulée.\n" ;; esac

reset-yes:
	$(COMPOSE) down --volumes --remove-orphans
	@printf "Conteneurs et volumes supprimés.\n"

shell:
	@if [ -z "$(SERVICE)" ]; then printf "Usage : make shell SERVICE=openplc|opcua|mqtt|zeek|hmi\n"; exit 1; fi
	@case "$(SERVICE)" in openplc|opcua|mqtt|zeek|hmi) $(COMPOSE) exec "$(SERVICE)" /bin/sh ;; *) printf "Service inconnu : %s\n" "$(SERVICE)" >&2; exit 1 ;; esac

capture:
	./scripts/capture.sh

clean:
	find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null
	find . -type f -name "*.pyc" -delete 2>/dev/null
	rm -rf .pytest_cache .mypy_cache .ruff_cache build dist
	rm -f *.tmp *.bak
	@printf "Fichiers temporaires locaux supprimés.\n"

version:
	@printf "Lab OT générique — version %s\n" "$(VERSION)"

changelog:
	@if [ -f CHANGELOG.md ]; then cat CHANGELOG.md; else printf "CHANGELOG.md est introuvable.\n"; exit 1; fi
