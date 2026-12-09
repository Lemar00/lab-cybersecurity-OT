1. Commander la pompe sans authentification  

curl -sS -X POST http://127.0.0.1:8080/api/control/pump \
  -H 'Content-Type: application/json' \
  -d '{"pump_state":1}'

sleep 3

curl -sS -X POST http://127.0.0.1:8080/api/control/pump \
  -H 'Content-Type: application/json' \
  -d '{"pump_state":0}'


2. Modifier momentanément une mesure — Modbus TCP

docker compose exec -T openplc python - <<'PY'
import time
from pymodbus.client import ModbusTcpClient

client = ModbusTcpClient("127.0.0.1", port=502)
client.connect()

def read():
    result = client.read_holding_registers(address=1, count=3, device_id=1)
    print("Registres :", result.registers if not result.isError() else result)

read()
write = client.write_register(address=1, value=999, device_id=1)
print("Écriture :", write)
read()
time.sleep(3)
read()

client.close()
PY



3. Lire ou publier un faux message — MQTT anonyme

docker compose exec mqtt mosquitto_sub \
  -h 127.0.0.1 -p 1883 -t 'usine/#' -v




docker compose exec mqtt mosquitto_pub \
  -h 127.0.0.1 -p 1883 \
  -t 'usine/tank_level' -m '999'




4. Lire des données OPC UA sans compte

docker compose exec -T opcua python - <<'PY'
import asyncio
from asyncua import Client

async def main():
    async with Client("opc.tcp://127.0.0.1:4840/usine") as client:
        node = client.get_node("ns=2;s=tank_level")
        print("tank_level =", await node.read_value())

asyncio.run(main())
PY