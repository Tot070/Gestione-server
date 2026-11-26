export default function Riepilogo({
  totaleServer,
  onlineCount,
  mediaCpu,
  spesaOra,
}) {
  return (
    <section className="riepilogo">
      <div className="kpi">
        <span className="kpi-label">Server Online</span>
        <span className="kpi-valore">
          {onlineCount} / {totaleServer}
        </span>
      </div>
      <div className="kpi">
        <span className="kpi-label">Media CPU (online)</span>
        <span className="kpi-valore">{mediaCpu}%</span>
      </div>
      <div className="kpi">
        <span className="kpi-label">Costo Orario Totale</span>
        <span className="kpi-valore">€ {spesaOra.toFixed(2)}/h</span>
      </div>
    </section>
  );
}