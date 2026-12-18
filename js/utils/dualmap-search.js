// Copiado de ~/Desktop/mapas_dualmap_web/demo/buscar.js (misma búsqueda que DualMap, utils/global_map_manager.py).
// Búsqueda de objetos como Dual Map (utils/global_map_manager.py), sin modelo en el navegador.
// La consulta ya trae su vector CLIP (datos/consultas.json, calculado con MobileCLIP-S2 igual que Dual Map).
// Puntuación de cada mueble = máximo entre la similitud con el mueble y con cada objeto que tiene encima.
// Todos los vectores vienen normalizados, así que la similitud coseno es el producto escalar.
// No depende de three.js: se puede copiar tal cual a otra web.

export function vector(b64) {
  const s = atob(b64), b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return new Float32Array(b.buffer);
}

const punto = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

// muebles: lista de objetos.json; devuelve [{indice, puntuacion, via}] de mayor a menor.
// via = null si gana el propio mueble, o la clase del objeto de encima que hizo ganar al mueble.
export function buscar(consulta, muebles) {
  return muebles.map((m, indice) => {
    m._v ??= vector(m.clip);
    let puntuacion = punto(consulta, m._v), via = null;
    for (const e of m.encima) {
      e._v ??= vector(e.clip);
      const s = punto(consulta, e._v);
      if (s > puntuacion) { puntuacion = s; via = e.clase; }
    }
    return { indice, puntuacion, via };
  }).sort((a, b) => b.puntuacion - a.puntuacion);
}
