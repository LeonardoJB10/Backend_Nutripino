const db = require('./db');
const bcrypt = require('bcryptjs');

const User = {
  findByEmail: (email, callback) => {
    db.query(
      'SELECT * FROM usuarios WHERE correo = ?', 
      [email], 
      callback
    );
  },

  findById: (id, callback) => {
    db.query(
      'SELECT id, nombre, usuario, perfil, correo, foto, estado FROM usuarios WHERE id = ?', 
      [id], 
      callback
    );
  },

  create: (userData, callback) => {
    const { nombre, usuario, password, perfil, correo, foto, estado } = userData;
    
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) return callback(err);
      
      // Obtener el siguiente ID disponible primero
      User.getNextId((err, nextId) => {
        if (err) return callback(err);
        
        db.query(
          'INSERT INTO usuarios (id, nombre, usuario, password, perfil, correo, foto, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [nextId, nombre, usuario, hashedPassword, perfil, correo, foto, estado || 1],
          callback
        );
      });
    });
  },

  update: (id, userData, callback) => {
    const { nombre, usuario, perfil, correo, foto, estado } = userData;
    
    db.query(
      'UPDATE usuarios SET nombre = ?, usuario = ?, perfil = ?, correo = ?, foto = ?, estado = ? WHERE id = ?',
      [nombre, usuario, perfil, correo, foto, estado, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query(
      'UPDATE usuarios SET estado = 2 WHERE id = ?',
      [id],
      callback
    );
  },

  getAll: (callback) => {
    db.query(
      'SELECT id, nombre, usuario, perfil, correo, foto, estado FROM usuarios',
      callback
    );
  },

  // Función para verificar la estructura de la tabla
  checkTableStructure: (callback) => {
    db.query(
      'SHOW CREATE TABLE usuarios',
      callback
    );
  },

  // Función para obtener el siguiente ID disponible
  getNextId: (callback) => {
    db.query(
      'SELECT MAX(id) as max_id FROM usuarios',
      (err, results) => {
        if (err) return callback(err);
        const nextId = (results[0].max_id || 0) + 1;
        callback(null, nextId);
      }
    );
  }
};

module.exports = User;