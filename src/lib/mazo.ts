// 🎮 Mazo del modo estudio: la tarjeta que te sabes sale del mazo; la que no, vuelve al final.
export function pasarTarjeta(mazo: readonly string[], sabida: boolean): string[] {
  const [actual, ...resto] = mazo;
  if (actual === undefined) return [];
  return sabida ? resto : [...resto, actual];
}
