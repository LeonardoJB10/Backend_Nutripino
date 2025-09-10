require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json({ 
  limit: '10mb',
  verify: (req, res, buf) => {
    try {
      JSON.parse(buf);
    } catch (e) {
      res.status(400).json({ 
        error: 'JSON inválido', 
        details: e.message,
        hint: 'Verifica que uses comillas dobles y no comillas simples en tu JSON'
      });
      throw new Error('Invalid JSON');
    }
  }
}));
app.use(express.urlencoded({ extended: true }));

// Middleware para manejar diferentes tipos de contenido
app.use((req, res, next) => {
  if (req.headers['content-type'] && req.headers['content-type'].includes('text/plain')) {
    req.headers['content-type'] = 'application/json';
  }
  next();
});

// Middleware de debugging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);
  next();
});

// Importar base de datos y modelos
const db = require('./db');
const User = require('./modeluser');

// Importar rutas (si existen)
try {
  const authRoutes = require('./routes/authRoutes');
  const userRoutes = require('./routes/userRoutes');
  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);
  console.log('Rutas cargadas correctamente');
} catch (error) {
  console.log('Creando rutas básicas por defecto');
  
  // Ruta de login básica
  app.post('/api/auth/login', (req, res) => {
    try {
      console.log('Request body recibido:', req.body);
      
      // Verificar que req.body existe
      if (!req.body) {
        return res.status(400).json({ 
          error: 'No se recibieron datos en el cuerpo de la petición',
          hint: 'Asegúrate de enviar Content-Type: application/json'
        });
      }
      
      const { correo, password } = req.body;
      
      // Verificar que los campos requeridos existen
      if (!correo || !password) {
        return res.status(400).json({ 
          error: 'Correo y password son requeridos',
          received: { correo, password }
        });
      }
      
      // Buscar usuario en la base de datos real
      User.findByEmail(correo, (err, results) => {
        if (err) {
          console.error('Error en base de datos:', err);
          return res.status(500).json({ error: 'Error en el servidor' });
        }

        if (results.length === 0) {
          return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        const user = results[0];
        
        // Verificar si el usuario está activo
        if (user.estado !== 1) {
          return res.status(401).json({ 
            error: 'Usuario inactivo. Contacta al administrador.' 
          });
        }

        // Verificar contraseña usando bcrypt
        const bcrypt = require('bcryptjs');
        bcrypt.compare(password, user.password, (err, isMatch) => {
          if (err) {
            console.error('Error comparando contraseñas:', err);
            return res.status(500).json({ error: 'Error en el servidor' });
          }

          if (!isMatch) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
          }

          // Generar token JWT
          const jwt = require('jsonwebtoken');
          const token = jwt.sign(
            { 
              id: user.id, 
              correo: user.correo, 
              perfil: user.perfil 
            },
            process.env.JWT_SECRET || 'tu_secreto_jwt_por_defecto',
            { expiresIn: '24h' }
          );

          // Remover password de la respuesta
          const { password: _, ...userWithoutPassword } = user;
          
          res.json({
            message: 'Login exitoso',
            token: token,
            user: userWithoutPassword
          });
        });
      });
    } catch (error) {
      console.error('Error en login:', error);
      res.status(500).json({ 
        error: 'Error interno del servidor',
        details: error.message 
      });
    }
  });

  // Ruta de registro
  app.post('/api/auth/register', (req, res) => {
    try {
      console.log('Request body recibido para registro:', req.body);
      
      // Verificar que req.body existe
      if (!req.body) {
        return res.status(400).json({ 
          error: 'No se recibieron datos en el cuerpo de la petición',
          hint: 'Asegúrate de enviar Content-Type: application/json'
        });
      }
      
      const { nombre, usuario, password, perfil, correo, foto } = req.body;
      
      // Verificar que los campos requeridos existen
      if (!nombre || !usuario || !password || !correo) {
        return res.status(400).json({ 
          error: 'Nombre, usuario, password y correo son requeridos',
          received: { nombre, usuario, password, correo }
        });
      }
      
      // Verificar que el correo no esté en uso
      User.findByEmail(correo, (err, results) => {
        if (err) {
          console.error('Error verificando email:', err);
          return res.status(500).json({ error: 'Error en el servidor' });
        }

        if (results.length > 0) {
          return res.status(400).json({ 
            error: 'El correo ya está registrado' 
          });
        }

        // Crear el usuario
        const userData = {
          nombre,
          usuario,
          password,
          perfil: perfil || 'Cliente',
          correo,
          foto: foto || '',
          estado: 1
        };

        User.create(userData, (err, results) => {
          if (err) {
            console.error('Error creando usuario:', err);
            return res.status(500).json({ 
              error: 'Error al crear usuario',
              details: err.message
            });
          }

          res.status(201).json({
            message: 'Usuario creado exitosamente',
            userId: results.insertId,
            user: {
              id: results.insertId,
              nombre,
              usuario,
              perfil: userData.perfil,
              correo,
              foto: userData.foto,
              estado: 1
            }
          });
        });
      });
    } catch (error) {
      console.error('Error en registro:', error);
      res.status(500).json({ 
        error: 'Error interno del servidor',
        details: error.message 
      });
    }
  });

  // Ruta para obtener usuarios (simulada)
  app.get('/api/users', (req, res) => {
    // Verificar si hay token de autorización
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
      return res.status(401).json({ error: 'Token de acceso requerido' });
    }

    const users = [
      { id: 6, nombre: 'Samantha Alpuche', usuario: 'SamanthaAlpuche', perfil: 'Cliente', correo: 'samanthaalpuche.11@gmail.com', foto: '1', estado: 2 },
      { id: 7, nombre: 'Santiago Diaz Santander', usuario: 'Chanimani', perfil: 'Cliente', correo: 'ssantander11@gmail.com', foto: '0', estado: 1 },
      { id: 3, nombre: 'Guillermo Alpuche', usuario: 'zinsatalble', perfil: 'Guia', correo: 'guillermoalpuche@hotmail.com', foto: '1', estado: 1 }
    ];
    
    res.json(users);
  });
}

// Ruta de prueba básica
app.get('/', (req, res) => {
  res.json({ message: 'API de Nutrición funcionando' });
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error('Error capturado:', err);
  
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'JSON inválido',
      details: err.message,
      hint: 'Verifica que uses comillas dobles y no comillas simples en tu JSON'
    });
  }
  
  res.status(500).json({
    error: 'Error interno del servidor',
    details: err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});