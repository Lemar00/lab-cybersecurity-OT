# Scripts du laboratoire

## start.sh

Construit et démarre les quatre conteneurs, puis attend leur disponibilité.

```bash
./scripts/start.sh
```

## stop.sh

Arrête les conteneurs sans supprimer les volumes.

```bash
./scripts/stop.sh
```

## status.sh

Affiche l’état Compose, les adresses attendues et les ports hôtes.

```bash
./scripts/status.sh
```

## test.sh

Teste Docker, les quatre conteneurs, les ports hôtes et les connexions internes.

```bash
./scripts/test.sh
```

## capture.sh

Capture 60 secondes de trafic sur `usine-net`, avec une limite approximative de 100 Mo.

```bash
./scripts/capture.sh
```

Le fichier est écrit dans `/logs/capture_YYYYMMDD_HHMMSS.pcap` dans le conteneur Zeek et dans le volume `zeek-logs`.
