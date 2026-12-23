const WHATSAPP_NUMBER = "56953155784"; 

const PRODUCTOS = [
  {
    id: "K103",
    nombre: "Botella Modelo K103",
    categoria: "Botellas",
    precio: 25000,
    // stock: 0,
    descripcion: "Grabado láser en base: Share • Sacrifice • Serve.",
    specs: [
      "Acero inoxidable térmico de doble pared",
      "Grabado láser permanente en la base",
      "Diseño: Share • Sacrifice • Serve + pan partido",
      "Tapa hermética antiderrames"
    ],
    variantes: [
      { color: "Negro", hex: "#1f1f1f", stock: 1 },
      { color: "Blanco", hex: "#f5f5f5", stock: 0 },
      { color: "Gris", hex: "#8e8e93", stock: 0 }
    ],
    imagenes: [
      "assets/01-K103.png",
      "assets/02-K103.png",
      "assets/03-K103.png",
      "assets/04-K103.png",
      "assets/05-K103.png",
      "assets/06-K103.png",
      "assets/07-K103.png"
    ]
  },
  {
    id: "K105",
    nombre: "Botella Modelo K105",
    categoria: "Botellas",
    precio: 20000,
    stock: 1,
    descripcion: "Edición especial con isotipo de pan partido.",
    specs: [
      "Acero inoxidable térmico de doble pared",
      "Grabado láser permanente en la base",
      "Diseño: Share • Sacrifice • Serve + pan partido",
      "Tapa hermética antiderrames"
    ],
    variantes: [
      { color: "Negro", hex: "#1f1f1f", stock: 10 } // Ajusta este número a tu stock real
    ],
    imagenes: [
      "assets/01-K105.png",
      "assets/02-K105.png",
      "assets/03-K105.png",
      "assets/04-K105.png",
      "assets/05-K105.png",
      "assets/06-K105.png",
      "assets/07-K105.png",
      "assets/08-K105.png"
    ]
  },
  {
    id: "K106",
    nombre: "Botella Modelo K106",
    categoria: "Botellas",
    precio: 25000,
    stock: 10,
    descripcion: "Base grabada en láser con diseño minimalista.",
    specs: [
      "Acero inoxidable térmico de doble pared",
      "Grabado láser permanente en la base",
      "Diseño: Share • Sacrifice • Serve + pan partido",
      "Tapa hermética antiderrames"
    ],
    variantes: [
      { color: "Negro", hex: "#1f1f1f", stock: 6 },
      { color: "Blanco", hex: "#f5f5f5", stock: 4 },
      { color: "Azul", hex: "#2563eb", stock: 0 }
    ],
    imagenes: [
      "assets/01-K106.png",
      "assets/02-K106.png",
      "assets/03-K106.png",
      "assets/04-K106.png",
      "assets/05-K106.png"
    ]
  }
];