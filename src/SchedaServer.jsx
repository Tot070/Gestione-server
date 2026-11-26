import BadgeStato from "./BadgeStato.jsx";

export default function SchedaServer({ server, avviso }) {
  const {
    nome,
    ruolo,
    ip,
    online,
    cpu,
    ram,
    disco,
    latenza,
    costoOra,
    servizi,
    manutenzione,
  } = server;

  return (
    <article className={`scheda ${online ? "" : "scheda-offline"}`}>
      <div className="scheda-header">
        <div>
          <h3>{nome}</h3>
          <span className="ruolo">{ruolo} · {ip}</span>
        </div>
        <BadgeStato online={online} />
      </div>

      <div className="metriche">
        <div className="metrica">
          <span>CPU</span>
          <strong>{cpu !== null ? `${cpu}%` : "N/D"}</strong>
        </div>
        <div className="metrica">
          <span>RAM</span>
          <strong>{ram !== null ? `${ram}%` : "N/D"}</strong>
        </div>
        <div className="metrica">
          <span>Disco</span>
          <strong>{disco !== null ? `${disco}%` : "N/D"}</strong>
        </div>
        <div className="metrica">
          <span>Latenza</span>
          <strong>{latenza !== null ? `${latenza} ms` : "N/D"}</strong>
        </div>
      </div>

      <div className="servizi">
        {servizi.map((srv) => (
          <span key={srv} className="tag-servizio">
            {srv}
          </span>
        ))}
      </div>

      {manutenzione && (
        <div className="manutenzione">
          Manutenzione: <strong>{manutenzione.data}</strong> — {manutenzione.motivo}
        </div>
      )}

      {avviso && (
        <div className={`avviso-box avviso-${avviso.livello}`}>
          [{avviso.livello.toUpperCase()}] {avviso.messaggio}
        </div>
      )}

      <div className="scheda-footer">
        Costo: <strong>€ {costoOra.toFixed(2)}/h</strong>
      </div>
    </article>
  );
}