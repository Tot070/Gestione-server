export default function Intestazione({ sistema }) {
  return (
    <header className="intestazione">
      <div>
        <h1>{sistema.nome}</h1>
        <p className="sottotitolo">
          Regione: <strong>{sistema.regione}</strong> · Aggiornamento:{" "}
          <span>{sistema.ultimoAggiornamento}</span>
        </p>
      </div>
      <div className="stato-generale">
        <span className="pallino" />
        {sistema.statoGenerale}
      </div>
    </header>
  );
}