const express = require('express');
const router = express.Router();
const controller = require('../controllers/supplierController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', isAuthenticated, controller.index);
router.get('/new', isAuthenticated, controller.newForm);
router.post('/', isAuthenticated, controller.create);
router.get('/:id/edit', isAuthenticated, controller.editForm);
router.put('/:id', isAuthenticated, controller.update);
router.delete('/:id', isAuthenticated, controller.delete);

module.exports = router;
