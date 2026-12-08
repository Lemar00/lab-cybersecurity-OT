FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

RUN mkdir -p /service-logs && chmod 0777 /service-logs

COPY requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r /app/requirements.txt

COPY simulator.py /app/simulator.py

EXPOSE 502 8080

CMD ["python", "-u", "simulator.py"]
