FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

RUN mkdir -p /service-logs && chmod 0777 /service-logs

COPY requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r /app/requirements.txt

COPY opcua_server.py /app/opcua_server.py

EXPOSE 4840

CMD ["python", "-u", "opcua_server.py"]
