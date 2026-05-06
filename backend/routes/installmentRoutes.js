const express = require('express')
const router = express.Router()

const {
  getInstallments,
  createInstallment,
  updateInstallment,
  deleteInstallment,
  markAsPaid
} = require('../controllers/installmentController')

router.get('/', getInstallments)
router.post('/', createInstallment)
router.patch('/:id', updateInstallment)
router.delete('/:id', deleteInstallment)
router.patch('/:id/pay', markAsPaid) // important

module.exports = router
