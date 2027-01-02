// ORGANIK COLLABS · configuración única. Todo lo que cambia (fechas, precios, números) se edita SOLO acá.
window.ORGANIK = {
  // Datos del proyecto Firebase (consola > Configuración del proyecto > Tus apps > Web)
  firebase: {
    apiKey: "AIzaSyBkA35LdyAlxXUNmq0KDrketpWERm11j8c",
    authDomain: "organik-collabs.firebaseapp.com",
    projectId: "organik-collabs",
    storageBucket: "organik-collabs.firebasestorage.app",
    messagingSenderId: "237359301179",
    appId: "1:237359301179:web:b4ddb1877548acc1a6921e"
  },
  emailScriptUrl: "https://script.google.com/macros/s/AKfycbxMe3IKvRXhI64qXOPtCOIB0on8fXWjAFG283cb60BA5mBq2aEfgJdg5BoHWWsHCqcB/exec",          // URL /exec del script de envío (cuenta organikxperience@gmail.com)
  whatsapp: "5493814666911",            // WhatsApp de Organik (prueba): 549 + código de área + número, sin + ni espacios
  transferencia: { alias: "ORGANIK.ACCESOS", titular: "Sofia Soledad ALDERETE", cbu: "1430001713040589640019" },   // alias de prueba; titular y CBU se muestran si los completás
    maxPorPersona: 10,
  cierreWeb: "2027-01-02T18:00:00-03:00",
  puerta: { precio: 30000, topeCT: 18 },   // topeCT: hora límite de ingreso de las entradas CT: Tanda 2 CT y Tanda 3 CT (la puerta las retiene pasada esa hora)
  // TRASLADOS (minibus Tucumán). El contador de lugares vive en Firestore (config/traslados) y se maneja desde el panel > Traslados.
  traslados: {
    cierre: "2027-01-02T17:00:00-03:00",   // fin de venta de traslados
    maxSolo: 2,                                  // máximo de lugares si compra SOLO traslado
    salida: "Minibus con salida a las 18:00 hs desde Plaza San Martín, Parque Avellaneda o Plaza Urquiza (San Miguel de Tucumán), rumbo a Lo de Tino",
    puntos: [   // puntos de subida (cada pasajero elige uno al comprar)
      { id: "sanmartin",  nombre: "Plaza San Martín",   hora: "18:00 a 18:20 hs" },
      { id: "avellaneda", nombre: "Parque Avellaneda",  hora: "18:20 a 18:40 hs" },
      { id: "urquiza",    nombre: "Plaza Urquiza",      hora: "18:40 a 19:00 hs" }
    ],
    opciones: [
      { id: "ida",        nombre: "Solo ida",                       detalle: "Sábado 02/01 · salida desde las 18:00 hs rumbo a Lo de Tino",                                                     tipo: "ida",        vuelta: "",    precio: 11000 },
      { id: "idavuelta2", nombre: "Ida y vuelta · regreso 2:00 hs", detalle: "Ida sáb 02/01 desde las 18:00 hs · Vuelta 02:00 hs desde Lo de Tino (madrugada del dom 03/01)",              tipo: "idavuelta", vuelta: "2AM", precio: 18000 },
      { id: "idavuelta5", nombre: "Ida y vuelta · regreso 5:00 hs", detalle: "Ida sáb 02/01 desde las 18:00 hs · Vuelta 05:00 hs desde Lo de Tino (madrugada del dom 03/01)",              tipo: "idavuelta", vuelta: "5AM", precio: 18000 }
    ]
  },
  tandas: [
  { id: "SuperEarly", nombre: "SuperEarly",       precio: 10000, desde: "2026-11-18T21:00:00-03:00", hasta: "2026-11-22T23:59:59.999-03:00" },
  { id: "Early1",     nombre: "Early tanda 1",    precio: 15000, desde: "2026-11-23T00:00:00-03:00", hasta: "2026-12-06T23:59:59.999-03:00" },
  { id: "Tanda2",     nombre: "Entrada tanda 2",  precio: 18000, desde: "2026-12-07T00:00:00-03:00", hasta: "2026-12-20T23:59:59.999-03:00", oculta: true },   // ya no se vende: queda para los pedidos hechos antes de dividirla
  { id: "Tanda2CT",   nombre: "Tanda 2 CT · con tope hasta las 18 hs", precio: 15000, desde: "2026-12-07T00:00:00-03:00", hasta: "2026-12-20T23:59:59.999-03:00" },
  { id: "Tanda2ST",   nombre: "Tanda 2 ST · sin tope horario",         precio: 18000, desde: "2026-12-07T00:00:00-03:00", hasta: "2026-12-20T23:59:59.999-03:00" },
  { id: "Tanda3",     nombre: "Entrada tanda 3",  precio: 23000, desde: "2026-12-21T00:00:00-03:00", hasta: "2026-12-31T23:59:59.999-03:00", oculta: true },   // ya no se vende: queda para los pedidos hechos antes de dividirla
  { id: "Tanda3CT",   nombre: "Tanda 3 CT · con tope hasta las 18 hs", precio: 18000, desde: "2026-12-21T00:00:00-03:00", hasta: "2026-12-31T23:59:59.999-03:00" },
  { id: "Tanda3ST",   nombre: "Tanda 3 ST · sin tope horario",         precio: 23000, desde: "2026-12-21T00:00:00-03:00", hasta: "2026-12-31T23:59:59.999-03:00" },
  // PROMO: pagan 3, entran 4 = $69.000 por 4 entradas (4 × $17.250). "pack" = entradas por promo. Sin tope horario.
  { id: "Promo3x4",   nombre: "PROMO · Pagan 3, Entran 4",             precio: 17250, pack: 4, desde: "2026-12-22T00:00:00-03:00", hasta: "2026-12-31T23:59:59.999-03:00" },
  { id: "Tanda4",     nombre: "Tanda 4",                               precio: 30000, desde: "2027-01-01T00:00:00-03:00", hasta: "2027-01-02T18:00:00-03:00" },
  // PROMO Tanda 4: pagan 3, entran 4 = $90.000 por 4 entradas (4 × $22.500). Sin tope horario.
  { id: "Promo4x3T4", nombre: "PROMO · Pagan 3, Entran 4", precio: 22500, pack: 4, desde: "2027-01-01T00:00:00-03:00", hasta: "2027-01-02T18:00:00-03:00" }
]
};
