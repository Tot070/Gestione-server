export default function ServerInEvidenza({ server }) {
  if (!server) {
    return (
      <section className="evidenza">
        <h2>Server più carico</h2>
        <p>Nessun server attualmente online.</p>
      </section>
    );
  }

  return (
    <section className="evidenza">
      <h2>Server più carico</h2>
      <div className="evidenza-contenuto">
        <div>
          <strong>{server.nome}</strong> ({server.ruolo}) — {server.ip}
        </div>
        <div className="evidenza-metriche">
          <span>CPU: <strong>{server.cpu}%</strong></span>
          <span>RAM: <strong>{server.ram}%</strong></span>
          <span>Costo: <strong>€ {server.costoOra.toFixed(2)}/h</strong></span>
        </div>
      </div>
    </section>
  );
}