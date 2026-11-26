export default function Avvisi({ avvisi, servers }) {
  const trovaNomeServer = (serverId) => {
    const trovato = servers.find((s) => s.id === serverId);
    return trovato ? trovato.nome : serverId;
  };

  return (
    <section className="sezione-avvisi">
      <h2>Avvisi di Sistema ({avvisi.length})</h2>
      {avvisi.length === 0 ? (
        <p>Nessun avviso attivo.</p>
      ) : (
        <ul className="lista-avvisi">
          {avvisi.map((avviso) => (
            <li
              key={avviso.id}
              className={`item-avviso avviso-${avviso.livello}`}
            >
              <span className="avviso-badge">{avviso.livello}</span>
              <strong>{trovaNomeServer(avviso.serverId)}:</strong>{" "}
              <span>{avviso.messaggio}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}