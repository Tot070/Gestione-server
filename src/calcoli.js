export function contaOnline(servers) {
  return servers.filter((s) => s.online).length;
}

export function mediaCpu(servers) {
  const attivi = servers.filter((s) => s.online && s.cpu !== null);
  if (attivi.length === 0) return 0;
  const somma = attivi.reduce((acc, s) => acc + s.cpu, 0);
  return Math.round(somma / attivi.length);
}

export function spesaTotale(servers) {
  return servers.reduce((acc, s) => acc + s.costoOra, 0);
}

export function trovaServerPiuCarico(servers) {
  const attivi = servers.filter((s) => s.online && s.cpu !== null);
  if (attivi.length === 0) return null;
  return attivi.reduce((max, s) => (s.cpu > max.cpu ? s : max), attivi[0]);
}

export function cercaAvviso(avvisi, serverId) {
  return avvisi.find((a) => a.serverId === serverId);
}



