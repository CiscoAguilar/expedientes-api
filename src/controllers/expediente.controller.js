const ExpedienteModel = require('../models/expediente.model');

const ExpedienteController = {

  async getAll(req, res) {
    try {
      const expedientes = await ExpedienteModel.getAll();
      res.json(expedientes);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener expedientes' });
    }
  },

  async getById(req, res) {
    try {
      const expediente = await ExpedienteModel.getById(req.params.id);
      if (!expediente) {
        return res.status(404).json({ error: 'Expediente no encontrado' });
      }
      res.json(expediente);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener expediente' });
    }
  },

  async create(req, res) {
    try {
      const { numero, asunto, estado } = req.body;
      if (!numero || !asunto || !estado) {
        return res.status(400).json({ error: 'Faltan campos requeridos' });
      }
      const nuevo = await ExpedienteModel.create(numero, asunto, estado);
      res.status(201).json(nuevo);
    } catch (error) {
      res.status(500).json({ error: 'Error al crear expediente' });
    }
  },

  async update(req, res) {
    try {
      const { numero, asunto, estado } = req.body;
      const actualizado = await ExpedienteModel.update(
        req.params.id, numero, asunto, estado
      );
      if (!actualizado) {
        return res.status(404).json({ error: 'Expediente no encontrado' });
      }
      res.json(actualizado);
    } catch (error) {
      res.status(500).json({ error: 'Error al actualizar expediente' });
    }
  },

  async remove(req, res) {
    try {
      await ExpedienteModel.remove(req.params.id);
      res.json({ mensaje: 'Expediente eliminado correctamente' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar expediente' });
    }
  }

};

module.exports = ExpedienteController;