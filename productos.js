const WHATSAPP_NUMBER = "56953155784"; 

const PRODUCTOS = [
  {
    id: "K103",
    nombre: "Botella 650 ml",
    categoria: "Botellas",
    precio: 25000,
    // stock: 0,
    descripcion: "Puedes personalizarla o escoger de las disponibles",
    specs: [
      "Acero inoxidable térmico de doble pared",
      "Grabado láser personalizado permanente",
      "Tapa hermética antiderrames",
      "24 horas de frío y 12 horas de calor"
    ],
    variantes: [
      { color: "Negro", hex: "#1f1f1f", stock: 1 },
      { color: "Blanco", hex: "#f5f5f5", stock: 0 },
      { color: "Gris", hex: "#8e8e93", stock: 0 }
    ],
    ediciones: [
      {
        nombre: "Personalizada (tu idea)",
        descripcion: "Envíame tu diseño o idea por WhatsApp",
        precioExtra: 0,
        imagen: null // null = no cambia la foto actual
      },
      {
        nombre: "Edición Pan Partido",
        descripcion: "Diseño minimalista con el isotipo y frase",
        precioExtra: 0,
        imagen: "assets/02-K103.png" // Cambia por la foto real de tu diseño
      }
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
    nombre: "Botella 500 ml",
    categoria: "Botellas",
    precio: 23000,
    // stock: 1,
    descripcion: "Puedes personalizarla o escoger de las disponibles",
    specs: [
      "Acero inoxidable térmico de doble pared",
      "Grabado láser personalizado permanente",
      "Tapa hermética antiderrames",
      "24 horas de frío y 12 horas de calor"
    ],
    variantes: [
      { color: "Negro", hex: "#1f1f1f", stock: 1 } 
    ],
    ediciones: [
      {
        nombre: "Personalizada (tu idea)",
        descripcion: "Envíame tu diseño o idea por WhatsApp",
        precioExtra: 0,
        imagen: null
      },
      {
        nombre: "Edición Limitada 01",
        descripcion: "Diseño grabado listo para entrega",
        precioExtra: 0,
        imagen: "assets/02-K105.png"
      }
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
    nombre: "Botella 600 ml",
    categoria: "Botellas",
    precio: 25000,
    // stock: 10,
    descripcion: "Puedes personalizarla o escoger de las disponibles",
    specs: [
      "Acero inoxidable térmico de doble pared",
      "Grabado láser personalizado permanente",
      "Tapa hermética antiderrames",
      "24 horas de frío y 12 horas de calor"
    ],
    variantes: [
      { color: "Negro", hex: "#1f1f1f", stock: 6 },
      { color: "Blanco", hex: "#f5f5f5", stock: 4 },
      { color: "Azul", hex: "#2563eb", stock: 0 }
    ],
    ediciones: [
      {
        nombre: "Personalizada (tu idea)",
        descripcion: "Envíame tu diseño o idea por WhatsApp",
        precioExtra: 0,
        imagen: null 
      },
      {
        nombre: "Edición SEMPRE DESBRAVADOR 2027",
        descripcion: "Diseño minimalista con el lema del Camporee Sudamericano 2027",
        precioExtra: 0,
        imagen: "assets/SEMPREDESBRAVADOR.png" 
      }
    ],
    imagenes: [
      // "assets/01-K106.png",
      "assets/01K106.png",
      "assets/02-K106.png",
      "assets/03-K106.png",
      "assets/04-K106.png",
      "assets/05-K106.png",
      "assets/SEMPREDESBRAVADOR.png"
    ]
  }
];