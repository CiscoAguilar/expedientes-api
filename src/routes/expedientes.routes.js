const express = require('express');
const router = express.Router();
const ExpedienteController = require('../controllers/expediente.controller');

router.get('/',     ExpedienteController.getAll);
router.get('/:id',  ExpedienteController.getById);
router.post('/',    ExpedienteController.create);
router.put('/:id',  ExpedienteController.update);
router.delete('/:id', ExpedienteController.remove);

module.exports = router;