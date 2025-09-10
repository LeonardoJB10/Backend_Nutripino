const User = require('../models/userModel');

const userController = {
  // Obtener todos los usuarios
  getAllUsers: (req, res) => {
    User.getAll((err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener usuarios' });
      }
      res.json(results);
    });
  },

  // Obtener usuario por ID
  getUserById: (req, res) => {
    const userId = req.params.id;
    
    User.findById(userId, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener usuario' });
      }
      
      if (results.length === 0) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      
      res.json(results[0]);
    });
  },

  // Crear nuevo usuario
  createUser: (req, res) => {
    const userData = req.body;
    
    User.create(userData, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al crear usuario' });
      }
      
      res.status(201).json({ 
        message: 'Usuario creado exitosamente', 
        userId: results.insertId 
      });
    });
  },

  // Actualizar usuario
  updateUser: (req, res) => {
    const userId = req.params.id;
    const userData = req.body;
    
    User.update(userId, userData, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al actualizar usuario' });
      }
      
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      
      res.json({ message: 'Usuario actualizado exitosamente' });
    });
  },

  // Eliminar usuario (cambiar estado)
  deleteUser: (req, res) => {
    const userId = req.params.id;
    
    User.delete(userId, (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error al eliminar usuario' });
      }
      
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      
      res.json({ message: 'Usuario eliminado exitosamente' });
    });
  }
};

module.exports = userController;