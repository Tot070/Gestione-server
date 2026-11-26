import "./App.css";
import { sistema, servers, avvisi } from "./dati.js";
import {
  contaOnline,
  mediaCpu,
  spesaTotale,
  trovaServerPiuCarico,
} from "./calcoli.js";
import Intestazione from "./Intestazione.jsx";
import Riepilogo from "./Riepilogo.jsx";
import ServerInEvidenza from "./ServerInEvidenza.jsx";
import GrigliaServer from "./GrigliaServer.jsx";
import Avvisi from "./Avvisi.jsx";

export default function App() {
  const onlineCount = contaOnline(servers);
  const cpuMedia = mediaCpu(servers);
  const spesaOra = spesaTotale(servers);
  const serverPiuCarico = trovaServerPiuCarico(servers);

  return (
    <div className="container">
      <Intestazione sistema={sistema} />
      <Riepilogo
        totaleServer={servers.length}
        onlineCount={onlineCount}
        mediaCpu={cpuMedia}
        spesaOra={spesaOra}
      />
      <ServerInEvidenza server={serverPiuCarico} />
      <GrigliaServer servers={servers} avvisi={avvisi} />
      <Avvisi avvisi={avvisi} servers={servers} />
    </div>
  );
}


/*
Risposte alle domande (punto 8):

1. Griglia con 7 o 5 server:
   - Se `dati-blackout.js` ha 7 server, nella griglia compaiono 7 schede (`SchedaServer`):
     `GrigliaServer` cicla sull'array `servers` ricevuto via `props` (con `map`) e
     renderizza una scheda per ogni elemento, con il relativo `BadgeStato` e i dati
     calcolati.
   - Se ha 5 server, compaiono 5 schede: il numero di card riflette direttamente la
     lunghezza e il contenuto dell'array passato a `GrigliaServer`, senza bisogno di
     modificare il componente o fissare un numero "hardcoded" di schede.

2. Perché cambiare una riga aggiorna più componenti senza toccarli (idea della settimana 7):
   - Il flusso unidirezionale dei dati dall'alto verso il basso tramite `props` e il
     rendering dichiarativo basato sui dati (componenti guidati dai dati e `props`,
     senza duplicare lo stato o cablare i valori nei figli): `App` funge da punto di
     ingresso dei dati e li passa verso il basso, mentre i componenti figli si limitano
     a leggere le `props` ricevute e a renderizzare di conseguenza.
*/



/*
Risposte alle domande (punto 9):

1. Pulsante "Riavvia":
   - Scrivere `server.online = true` dentro `SchedaServer` non va fatto perché le props
     sono di sola lettura e mutare direttamente un oggetto rompe il flusso dati
     unidirezionale e la prevedibilità del rendering in React.
   - Il dato `online` vive nella sorgente dati gestita da `App` (da `src/dati.js`), e
     dovrebbe essere aggiornato da `App` (chi possiede il dato) tramite una funzione
     handler passata come prop alla scheda.
   - A fine settimana 7 manca lo stato reattivo di React (es. `useState`) per far
     evolvere i dati nel tempo e provocare un nuovo rendering quando l'utente clicca.

2. Stato calcolato due volte:
   - È impossibile che griglia e riepilogo divergano perché entrambi si basano sugli
     stessi dati e sulla stessa funzione pura e deterministica `statoServer(server)`:
     a parità di server, lo stato calcolato per la scheda e quello conteggiato per
     "Critici" sono identici.

3. Chi riceve cosa (`BadgeStato` con la sola stringa `stato`):
   - Passare solo `stato` rende `BadgeStato` disaccoppiato dalla forma di `server` e
     facilmente riutilizzabile in altri punti dell'app, concentrando in un solo
     componente la resa visiva di ciascuno stato.
*/