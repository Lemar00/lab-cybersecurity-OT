const $ = (selector) => document.querySelector(selector);
const serviceNames = { openplc: "OpenPLC", opcua: "OPC UA", mqtt: "Mosquitto", zeek: "Zeek", hmi: "HMI / SCADA" };
let currentLog = "openplc-log";
let latestPumpState = 0;
let lastLogRefresh = 0;
let toastTimer;

function setClock() {
  const now = new Date();
  $("#clock").textContent = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(now);
}

function setService(name, service) {
  const card = document.querySelector(`[data-service="${name}"]`);
  const pill = card.querySelector(".state-pill");
  const state = pill.querySelector("b");
  pill.classList.toggle("down", !service.up);
  state.textContent = service.up ? "ACTIF" : "ARRÊTÉ";
  card.setAttribute("aria-label", `${serviceNames[name]} ${service.up ? "actif" : "arrêté"} : ${service.detail}`);
}

function showToast(message, error = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("error", error);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function showPump(state) {
  latestPumpState = Number(state) === 1 ? 1 : 0;
  const running = latestPumpState === 1;
  $("#pump-label").textContent = running ? "EN MARCHE" : "À L’ARRÊT";
  $("#pump-detail").textContent = running ? "Pompe en fonctionnement" : "Pompe à l’arrêt";
  $("#pump-dot").classList.toggle("on", running);
  const button = $("#pump-toggle");
  button.disabled = !$("[data-service='openplc'] .state-pill b").textContent.includes("ACTIF");
  button.classList.toggle("stop", running);
  button.innerHTML = `<span></span>${running ? "Arrêter" : "Démarrer"}`;
  button.setAttribute("aria-label", `${running ? "Arrêter" : "Démarrer"} la pompe simulée`);
}

function render(data) {
  const values = data.values || {};
  for (const [name, service] of Object.entries(data.services || {})) setService(name, service);

  if (Number.isFinite(Number(values.tank_level))) {
    const level = Math.max(0, Math.min(100, Number(values.tank_level)));
    $("#tank-level").textContent = Math.round(level);
    $("#level-metric").textContent = Math.round(level);
    $("#water").style.height = `${level}%`;
    $("#level-state").textContent = level < 25 ? "NIVEAU BAS" : level > 90 ? "NIVEAU HAUT" : "NIVEAU NORMAL";
    $("#topic-level").textContent = values.tank_level;
  }
  if (values.flow_rate !== undefined) {
    $("#flow-rate").textContent = values.flow_rate;
    $("#topic-flow").textContent = values.flow_rate;
  }
  if (values.pump_state !== undefined) {
    showPump(values.pump_state);
    $("#topic-pump").textContent = Number(values.pump_state) === 1 ? "MARCHE" : "ARRÊT";
  }

  const opcua = data.services?.opcua?.up;
  $("#source-label").textContent = opcua ? "Source OPC UA" : "Source OPC UA indisponible";
  $("#source-detail").textContent = opcua ? "Endpoint TCP OPC UA joignable" : "Le serveur OPC UA ne répond pas";
  $("#source-pill").textContent = opcua ? "CONNECTÉ" : "PERDU";
  $("#source-pill").classList.toggle("down", !opcua);

  const zeekLogs = data.services?.zeek?.logs || [];
  const selected = zeekLogs.find((item) => item.key === currentLog);
  $("#log-count").textContent = selected ? `${formatBytes(selected.bytes)} · zeek-logs` : "Volume zeek-logs";
  $("#updated").textContent = `Données reçues à ${new Date().toLocaleTimeString("fr-FR")}`;
  if (Date.now() - lastLogRefresh > 12000) loadLog(currentLog);
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

async function refresh() {
  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    if (!response.ok) throw new Error("Lecture de l’état impossible");
    render(await response.json());
  } catch {
    $("#updated").textContent = "Passerelle HMI indisponible";
    for (const name of Object.keys(serviceNames)) setService(name, { up: false });
    showPump(latestPumpState);
  }
}

async function loadLog(key) {
  currentLog = key;
  lastLogRefresh = Date.now();
  document.querySelectorAll(".log-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.log === key));
  $("#log-file").textContent = "Lecture du fichier…";
  $("#log-output").textContent = "Chargement…";
  try {
    const response = await fetch(`/api/logs/${key}`, { cache: "no-store" });
    const result = await response.json();
    $("#log-file").textContent = result.path || result.file;
    if (!result.available) {
      $("#log-output").textContent = `Le fichier ${result.file} n’a pas encore été créé.\n\nZeek crée certains journaux uniquement lorsqu’il observe le protocole correspondant.`;
      $("#log-updated").textContent = "Aucune entrée disponible";
      return;
    }
    $("#log-output").textContent = result.lines.join("\n") || "Journal créé, aucune entrée pour le moment.";
    $("#log-output").scrollTop = $("#log-output").scrollHeight;
    $("#log-updated").textContent = `Mis à jour ${new Date().toLocaleTimeString("fr-FR")}`;
  } catch {
    $("#log-output").textContent = "Impossible de lire ce journal Zeek.";
    $("#log-updated").textContent = "Lecture indisponible";
  }
}

async function togglePump() {
  const button = $("#pump-toggle");
  button.disabled = true;
  try {
    const response = await fetch("/api/pump", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pump_state: latestPumpState ? 0 : 1 }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Commande refusée");
    showPump(result.pump_state);
    showToast(result.pump_state ? "Pompe simulée démarrée" : "Pompe simulée arrêtée");
    await refresh();
  } catch (error) {
    showToast(error.message || "Commande impossible", true);
    await refresh();
  } finally {
    button.disabled = false;
  }
}

document.querySelectorAll(".log-tab").forEach((tab) => tab.addEventListener("click", () => loadLog(tab.dataset.log)));
$("#reload-logs").addEventListener("click", () => loadLog(currentLog));
$("#pump-toggle").addEventListener("click", togglePump);
setClock();
setInterval(setClock, 1000);
refresh();
setInterval(refresh, 2000);
