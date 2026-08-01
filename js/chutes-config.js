// ============================================================================
// REGISTRO DE CHUTES
// ============================================================================
// Cada entrada define TODO lo que hace distinto a un chute: su modelo 3D,
// sus categorias de piezas (con su propia logica de clasificacion y estados/
// colores), y como se arman las fotos del informe PDF.
//
// PARA AGREGAR UN CHUTE NUEVO:
// 1. Sube el archivo .glb a la carpeta /models
// 2. Copia un bloque de este archivo y ajustalo (ver comentarios abajo)
// 3. No hace falta tocar ningun otro archivo del proyecto
// ============================================================================

const CHUTES_CONFIG = {

  // ---------------- CHUTE CV-201 ----------------
  CV201: {
    nombre: "Chute de alimentacion CV-201",
    ot: "34W",
    otNombre: "Mec Camb Cajn Alim CV201 SD",
    modelo: "models/CV201.glb",

    // Cada categoria = un grupo de piezas con su propia logica de color/estado.
    // "match" recibe el nombre limpio de la pieza (sin el sufijo "-1" del glTF)
    // y debe devolver true si esa pieza pertenece a esta categoria.
    categorias: [
      {
        key: "placas",
        label: "Placas guia",
        match: function (name) { return name.indexOf("Pg-") === 0; },
        estados: [
          { name: "No inspeccionado", color: 0xD9D7CF },
          { name: "Cambio", color: 0x639922 },
          { name: "Volteo", color: 0xE24B4A },
          { name: "Proxima mantencion", color: 0xFAC775 }
        ]
      },
      {
        key: "estructura",
        label: "Estructura",
        match: function (name) { return name.indexOf("Pm-") === 0; },
        estados: [
          { name: "No inspeccionado", color: 0x8B95A1 },
          { name: "Cambio", color: 0x639922 },
          { name: "Proximo a cambio", color: 0xFAC775 }
        ]
      }
    ],

    // Vistas fotograficas que arma el informe PDF, en orden.
    // tipo "pared": vista ortogonal (elevacion plana) con corte al centro,
    //   sideSign -1 = "izquierda" y +1 = "derecha" segun la flecha de flujo real.
    // tipo "isometrica": vista 3D normal, sin corte, con los planos que le pases.
    vistasReporte: [
      { titulo: "Placas guia - pared izquierda", tipo: "pared", sideSign: -1, categoria: "placas" },
      { titulo: "Placas guia - pared derecha", tipo: "pared", sideSign: 1, categoria: "placas" },
      { titulo: "Estructura - pared izquierda", tipo: "pared", sideSign: -1, categoria: "estructura" },
      { titulo: "Estructura - pared derecha", tipo: "pared", sideSign: 1, categoria: "estructura" },
      {
        titulo: "Estructura - zona central (vista isometrica)", tipo: "isometrica", categoria: "estructura",
        filtro: function (name) { return name.indexOf("sup") !== -1 || name.indexOf("ant") !== -1; }
      }
    ]
  },

  // ---------------- CHUTE CV-202 ----------------
  // Usa el mismo modelo 3D que CV-201 por ahora (misma geometria de prueba).
  // Cuando tengas el modelo real de la CV-202, solo reemplaza models/CV202.glb
  // y ajusta el "match" de las categorias si los nombres de las piezas cambian.
  CV202: {
    nombre: "Chute de alimentacion CV-202",
    ot: "PENDIENTE",
    otNombre: "Reemplazar con el nombre real de la actividad",
    modelo: "models/CV202.glb",

    categorias: [
      {
        key: "placas",
        label: "Placas guia",
        match: function (name) { return name.indexOf("Pg-") === 0; },
        estados: [
          { name: "No inspeccionado", color: 0xD9D7CF },
          { name: "Cambio", color: 0x639922 },
          { name: "Volteo", color: 0xE24B4A },
          { name: "Proxima mantencion", color: 0xFAC775 }
        ]
      },
      {
        key: "estructura",
        label: "Estructura",
        match: function (name) { return name.indexOf("Pm-") === 0; },
        estados: [
          { name: "No inspeccionado", color: 0x8B95A1 },
          { name: "Cambio", color: 0x639922 },
          { name: "Proximo a cambio", color: 0xFAC775 }
        ]
      }
    ],

    vistasReporte: [
      { titulo: "Placas guia - pared izquierda", tipo: "pared", sideSign: -1, categoria: "placas" },
      { titulo: "Placas guia - pared derecha", tipo: "pared", sideSign: 1, categoria: "placas" },
      { titulo: "Estructura - pared izquierda", tipo: "pared", sideSign: -1, categoria: "estructura" },
      { titulo: "Estructura - pared derecha", tipo: "pared", sideSign: 1, categoria: "estructura" },
      {
        titulo: "Estructura - zona central (vista isometrica)", tipo: "isometrica", categoria: "estructura",
        filtro: function (name) { return name.indexOf("sup") !== -1 || name.indexOf("ant") !== -1; }
      }
    ]
  }

  // ---------------- EJEMPLO: chute solo con placas de distinto tamano ----------------
  // (referencia para cuando agregues el proximo chute; puedes borrar este bloque)
  //
  // CV999: {
  //   nombre: "Chute de ejemplo",
  //   ot: "00X",
  //   otNombre: "Nombre de la actividad",
  //   modelo: "models/CV999.glb",
  //   categorias: [
  //     {
  //       key: "placasA",
  //       label: "Placas tipo A",
  //       match: function (name) { return name.indexOf("PlacaA-") === 0; },
  //       estados: [
  //         { name: "No inspeccionado", color: 0xD9D7CF },
  //         { name: "Cambio", color: 0x639922 },
  //         { name: "Proxima mantencion", color: 0xFAC775 }
  //       ]
  //     },
  //     {
  //       key: "placasB",
  //       label: "Placas tipo B",
  //       match: function (name) { return name.indexOf("PlacaB-") === 0; },
  //       estados: [
  //         { name: "No inspeccionado", color: 0xC9C7BE },
  //         { name: "Cambio", color: 0x639922 },
  //         { name: "Proxima mantencion", color: 0xFAC775 }
  //       ]
  //     }
  //   ],
  //   vistasReporte: [
  //     { titulo: "Placas tipo A", tipo: "isometrica", categoria: "placasA" },
  //     { titulo: "Placas tipo B", tipo: "isometrica", categoria: "placasB" }
  //   ]
  // }

};
