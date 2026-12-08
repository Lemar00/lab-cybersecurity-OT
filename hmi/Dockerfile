FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app
COPY app.py index.html app.css app.js ./
USER 1883:1883

EXPOSE 8090
CMD ["python", "-u", "app.py"]
