const express = require('express');
const router = express.Router()
const categoryController = require('../controller/category')
router.get('/',categoryController.findAll);
router.post('/',categoryController.create);
//router.get('/:id', userController.findOne);

module.exports = router