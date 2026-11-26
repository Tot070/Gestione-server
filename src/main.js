import "./style.css";
import { sistema, servers as serversIniziali, avvisi } from "./dati.js";
import {
  contaOnline,
  mediaCpu,
  spesaTotale,
  trovaServerPiuCarico,
  cercaAvviso,
} from "./calcoli.js";

const STORAGE_KEY = "pannello-servers-state";

let servers = JSON.parse(localStorage.getItem(STORAGE_KEY)) || serversIniziali;
let testoRicerca = "";
let soloOnline = false;

const intestazione = document.querySelector("#intestazione");
const riepilogo = document.querySelector("#riepilogo");
const evidenza = document.querySelector("#evidenza");
const titoloGriglia = document.querySelector("#titolo-griglia");
const griglia = document.querySelector("#griglia-server");
const titoloAvvisi = document.querySelector("#titolo-avvisi");
const listaAvvisi = document.querySelector("#lista-avvisi");
const campoRicerca = document.querySelector("#campo-ricerca");
const filtroOnline = document.querySelector("#filtro-online");

function salvaStato() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(servers));
}

function escapeHTML(testo) {
  return String(testo).replace(/[&<>"']/g, (carattere) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[carattere]);
}

function renderIntestazione() {
  if (!intestazione) return;
  intestazione.innerHTML = `
    <div>
      <h1>${escapeHTML(sistema.nome)}</h1>
      <p class="sottotitolo">
        Regione: <strong>${escapeHTML(sistema.regione)}</strong> · Aggiornamento:
        <span>${escapeHTML(sistema.ultimoAggiornamento)}</span>
      </p>
    </div>
    <div class="stato-generale">
      <span class="pallino"></span>
      ${escapeHTML(sistema.statoGenerale)}
    </div>
  `;
}

function renderRiepilogo() {
  if (!riepilogo) return;
  const onlineCount = contaOnline(servers);
  const cpuMedia = mediaCpu(servers);
  const spesaOra = spesaTotale(servers);

  riepilogo.innerHTML = `
    <div class="kpi">
      <span class="kpi-label">Server Online</span>
      <span class="kpi-valore">${onlineCount} / ${servers.length}</span>
    </div>
    <div class="kpi">
      <span class="kpi-label">Media CPU (online)</span>
      <span class="kpi-valore">${cpuMedia}%</span>
    </div>
    <div class="kpi">
      <span class="kpi-label">Costo Orario Totale</span>
      <span class="kpi-valore">€ ${spesaOra.toFixed(2)}/h</span>
    </div>
  `;
}

function renderEvidenza() {
  if (!evidenza) return;
  const piuCarico = trovaServerPiuCarico(servers);

  if (!piuCarico) {
    evidenza.innerHTML = `
      <h2>Server più carico</h2>
      <p>Nessun server attualmente online.</p>
    `;
    return;
  }

  evidenza.innerHTML = `
    <h2>Server più carico</h2>
    <div class="evidenza-contenuto">
      <div>
        <strong>${escapeHTML(piuCarico.nome)}</strong> (${escapeHTML(piuCarico.ruolo)}) — ${escapeHTML(piuCarico.ip)}
      </div>
      <div class="evidenza-metriche">
        <span>CPU: <strong>${piuCarico.cpu}%</strong></span>
        <span>RAM: <strong>${piuCarico.ram}%</strong></span>
        <span>Costo: <strong>€ ${piuCarico.costoOra.toFixed(2)}/h</strong></span>
      </div>
    </div>
  `;
}

function renderGriglia() {
  if (!griglia) return;

  const filtrati = servers.filter((srv) => {
    const matchTesto =
      srv.nome.toLowerCase().includes(testoRicerca) ||
      srv.ruolo.toLowerCase().includes(testoRicerca);
    const matchStato = !soloOnline || srv.online;
    return matchTesto && matchStato;
  });

  if (titoloGriglia) {
    titoloGriglia.textContent = `Elenco Server (${filtrati.length})`;
  }

  griglia.innerHTML = filtrati
    .map((srv) => {
      const avviso = cercaAvviso(avvisi, srv.id);

      const serviziHTML = srv.servizi
        .map((s) => `<span class="tag-servizio">${escapeHTML(s)}</span>`)
        .join("");

      const manutenzioneHTML = srv.manutenzione
        ? `<div class="manutenzione">
             Manutenzione: <strong>${escapeHTML(srv.manutenzione.data)}</strong> — ${escapeHTML(srv.manutenzione.motivo)}
           </div>`
        : "";

      const avvisoHTML = avviso
        ? `<div class="avviso-box avviso-${escapeHTML(avviso.livello)}">
             [${escapeHTML(avviso.livello.toUpperCase())}] ${escapeHTML(avviso.messaggio)}
           </div>`
        : "";

      return `
        <article class="scheda ${srv.online ? "" : "scheda-offline"}" data-id="${escapeHTML(srv.id)}">
          <div class="scheda-header">
            <div>
              <h3>${escapeHTML(srv.nome)}</h3>
              <span class="ruolo">${escapeHTML(srv.ruolo)} · ${escapeHTML(srv.ip)}</span>
            </div>
            <span class="badge ${srv.online ? "badge-online" : "badge-offline"}">
              ${srv.online ? "Online" : "Offline"}
            </span>
          </div>

          <div class="metriche">
            <div class="metrica">
              <span>CPU</span>
              <strong>${srv.cpu !== null ? `${srv.cpu}%` : "N/D"}</strong>
            </div>
            <div class="metrica">
              <span>RAM</span>
              <strong>${srv.ram !== null ? `${srv.ram}%` : "N/D"}</strong>
            </div>
            <div class="metrica">
              <span>Disco</span>
              <strong>${srv.disco !== null ? `${srv.disco}%` : "N/D"}</strong>
            </div>
            <div class="metrica">
              <span>Latenza</span>
              <strong>${srv.latenza !== null ? `${srv.latenza} ms` : "N/D"}</strong>
            </div>
          </div>

          <div class="servizi">${serviziHTML}</div>
          ${manutenzioneHTML}
          ${avvisoHTML}

          <div class="scheda-footer">
            <span>Costo: <strong>€ ${srv.costoOra.toFixed(2)}/h</strong></span>
            <button type="button" class="btn-toggle" data-id="${escapeHTML(srv.id)}">
              ${srv.online ? "Spegni" : "Avvia"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAvvisi() {
  if (!listaAvvisi) return;

  if (titoloAvvisi) {
    titoloAvvisi.textContent = `Avvisi di Sistema (${avvisi.length})`;
  }

  if (avvisi.length === 0) {
    listaAvvisi.innerHTML = `<li>Nessun avviso attivo.</li>`;
    return;
  }

  listaAvvisi.innerHTML = avvisi
    .map((avviso) => {
      const serverTrovato = servers.find((s) => s.id === avviso.serverId);
      const nomeServer = serverTrovato ? serverTrovato.nome : avviso.serverId;

      return `
        <li class="item-avviso avviso-${escapeHTML(avviso.livello)}">
          <span class="avviso-badge">${escapeHTML(avviso.livello)}</span>
          <strong>${escapeHTML(nomeServer)}:</strong>
          <span>${escapeHTML(avviso.messaggio)}</span>
        </li>
      `;
    })
    .join("");
}

function render() {
  renderIntestazione();
  renderRiepilogo();
  renderEvidenza();
  renderGriglia();
  renderAvvisi();
}

function toggleServer(id) {
  servers = servers.map((srv) => {
    if (srv.id === id) {
      const nuovoStato = !srv.online;
      return {
        ...srv,
        online: nuovoStato,
        cpu: nuovoStato ? 35 : null,
        ram: nuovoStato ? 50 : null,
        latenza: nuovoStato ? 20 : null,
      };
    }
    return srv;
  });

  salvaStato();
  render();
}

if (campoRicerca) {
  campoRicerca.addEventListener("input", (evento) => {
    testoRicerca = evento.target.value.trim().toLowerCase();
    renderGriglia();
  });
}

if (filtroOnline) {
  filtroOnline.addEventListener("change", (evento) => {
    soloOnline = evento.target.checked;
    renderGriglia();
  });
}

if (griglia) {
  griglia.addEventListener("click", (evento) => {
    const bottone = evento.target.closest(".btn-toggle");
    if (!bottone) return;

    const id = bottone.dataset.id;
    toggleServer(id);
  });
}

render();