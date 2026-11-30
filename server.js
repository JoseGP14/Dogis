const express = require('express');
const path = require('path');
const app = express();
const PUERTO = 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const mensajes = [];

app.post('/api/contacto', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !correo.includes('@') || !mensaje) {
    return res.status(400).json({ error: 'Campos inválidos' });
  }

  mensajes.push(req.body);
  console.log("Nuevo mensaje recibido:", req.body);
  res.status(201).json({ texto: 'Mensaje enviado con éxito' });
});

app.get('/api/mensajes', (req, res) => {
  res.json(mensajes);
});

// Datos de prueba para las rutas /api/menu

const mascotas = [
  {
    id: 1,
    nombre: 'Plutón',
    especie: 'Perro',
    raza: 'Golden Retriever',
    tamaño: 'Grande',
    temperamento: 'Amigable y juguetón',
    edad: '3 años',
    descripcion: 'Perro inteligente y amable, excelente compañero para familias y personas activas.',
    disponible: true,
    imagen: 'https://labradorygolden.com/wp-content/uploads/2025/05/golden-retriever.jpg.webp'
  },
  {
    id: 2,
    nombre: 'Peggy',
    especie: 'Perro',
    raza: 'Mezcla de pug con crestado chino',
    tamaño: 'Pequeño',
    temperamento: 'Energética y curiosa',
    edad: '2 años',
    descripcion: 'Perra llena de energía y curiosidad, ideal para familias con niños y personas activas.',
    disponible: true,
    imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbfXixwL9KXFG09HSJiBkpZUaDnx8hy7U4ALJvjtkyX0UWNcZ8mZHBT_Y&s=10'
  },
  {
    id: 3,
    nombre: 'Luna',
    especie: 'Perro',
    raza: 'Mestiza',
    tamaño: 'Mediano',
    temperamento: 'Cariñosa y juguetona',
    edad: '1 año',
    descripcion: 'Perra mestiza que disfruta de los paseos y busca una familia cariñosa.',
    disponible: true,
    imagen: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    nombre: 'Max',
    especie: 'Perro',
    raza: 'Mestizo',
    tamaño: 'Mediano',
    temperamento: 'Juguetón y cariñoso',
    edad: 'Cachorro',
    descripcion: 'Cachorro mestizo al que le encanta explorar y busca una familia que le brinde amor y compañía.',
    disponible: true,
    imagen: 'IMG/dog1.jpg'
  },
  {
    id: 5,
    nombre: 'Gomi',
    especie: 'Perro',
    raza: 'Tipo maltés',
    tamaño: 'Pequeño',
    temperamento: 'Cariñoso',
    edad: 'Cachorro',
    descripcion: 'Cachorro de pelaje blanco y esponjoso que busca un hogar lleno de amor.',
    disponible: true,
    imagen: 'IMG/dog2.jpg'
  }
];

app.get('/api/menu', (req, res) => {
  res.json(mascotas);
});

// Ruta con parámetro: ":id" es una parte de la dirección que cambia
// Ejemplo: /api/menu/2 -> el 2 queda guardado en req.params.id
app.get('/api/menu/:id', (req, res) => {
  // Busca en el arreglo el producto cuyo id coincida
  // Number() convierte el texto "2" en el número 2, porque === compara también el tipo
  const p = mascotas.find((x) => x.id === Number(req.params.id));
  // Si no se encontró el producto (p quedó vacío)...
  if (!p) {
    // ...responde con el código 404 (no encontrado) y un mensaje de error en JSON
    // return hace que la función termine aquí y no siga a la línea de abajo
    return res.status(404).json({ error: 'No existe' });
  }
  // Si sí se encontró, envía ese producto en formato JSON
  res.json(p);
});

// Deja el servidor encendido, escuchando peticiones en el puerto 3000
// Conecta Vite al servidor y luego lo enciende
async function iniciar() {
  // import() carga Vite desde un archivo CommonJS
  const { createServer } = await import('vite');
  const vite = await createServer({
    server: { middlewareMode: true }, // Vite funciona dentro de Express
    appType: 'mpa'                    // Sitio con varias páginas HTML
  });
  app.use(vite.middlewares);

  app.listen(PUERTO, () => {
    console.log(`Servidor listo en http://localhost:${PUERTO}`);
  });
}

iniciar();