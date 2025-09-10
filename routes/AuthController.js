const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authController = {
  login: (req, res) => {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({ error: 'Correo y contraseña son requeridos' });
    }

    User.findByEmail(correo, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error en el servidor' });
      }

      if (results.length === 0) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      const user = results[0];

      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err) {
          return res.status(500).json({ error: 'Error en el servidor' });
        }

        if (!isMatch) {
          return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        const token = jwt.sign(
          { 
            id: user.id, 
            correo: user.correo, 
            perfil: user.perfil 
          },
          process.env.JWT_SECRET,
          { expiresIn: '24h' }
        );

        const { password: _, ...userWithoutPassword } = user;
        res.json({
          message: 'Login exitoso',
          token,
          user: userWithoutPassword
        });
      });
    });
  },

  verifyToken: (req, res) => {
    res.json({ 
      valid: true, 
      user: req.user 
    });
  }
};

module.exports = authController;