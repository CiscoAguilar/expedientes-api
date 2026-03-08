const pool = require('../config/database');

const ExpedienteModel = {

  async getAll() {
    const result = await pool.query(
      'SELECT * FROM expedientes ORDER BY id ASC'
    );
    return result.rows;
  },

  async getById(id) {
    const result = await pool.query(
      'SELECT * FROM expedientes WHERE id = $1',
      [id]
    );
    return result.rows[0];
  },

  async create(numero, asunto, estado) {
    const result = await pool.query(
      'SELECT * FROM expedientes WHERE id = $1',
      [id]
    );
    return result.rows[0];
  },

  async create(numero, asunto, estado) {
    const result = await pool.query(
      `INSERT INTO expedientes (numero, asunto, estado)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [numero, asunto, estado]
    );
    return result.rows[0];
  },

  async update(id, numero, asunto, estado) {
    const result = await pool.query(
      `UPDATE expedientes
       SET numero = $1, asunto = $2, estado = $3
       WHERE id = $4
       RETURNING *`,
      [numero, asunto, estado, id]
    );
    return result.rows[0];
  },

  async remove(id) {
    await pool.query(
      'DELETE FROM expedientes WHERE id = $1',
      [id]
    );
  }

};

module.exports = ExpedienteModel;