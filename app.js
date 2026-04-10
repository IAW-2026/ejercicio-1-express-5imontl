const express = require('express');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Middleware para archivos estáticos
app.use(express.static('public'));

/* Ruta raíz
app.get('/', (req, res) => {
  res.send('Hola mundo!');
});
*/

// Ruta de informacion sobre el sitio
app.get('/acerca', (req, res) => {
  res.sendFile('acerca.html', { root: 'public' });
});

// Ruta formulario y datos de contacto
app.get('/contacto', (req, res) => {
  res.sendFile('contacto.html', { root: 'public' });
});

// Middleware básico para manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '¡Algo salió mal!' });
});

// Para vercel 
module.exports = app;

// Iniciar servidor
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
}
