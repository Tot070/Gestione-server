import SchedaServer from "./SchedaServer.jsx";
import { cercaAvviso } from "./calcoli.js";

export default function GrigliaServer({ servers, avvisi }) {
  return (
    <section className="sezione-griglia">
      <h2>Elenco Server ({servers.length})</h2>
      <div className="griglia-server">
        {servers.map((server) => (
          <SchedaServer
            key={server.id}
            server={server}
            avviso={cercaAvviso(avvisi, server.id)}
          />
        ))}
      </div>
    </section>
  );
}