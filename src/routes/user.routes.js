const express = require('express')
const StudentController = require('../controller/student.controller')
const router = express.Router()
router.get ('/',StudentController.list)
router.post ('/',StudentController.create)
router.get('/:id', StudentController.getByld);
router.put('/:id', StudentController.update);
router.delete('/:id', StudentController.remove);
module.exports = router 