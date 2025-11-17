import { Router } from 'express'
import { 
  getCustomers,
  createSale,
  getSales,
  searchCustomerByCode,
  getSalesReport  
} from '../controllers/customer.controller.js'
import verifyToken from '../middlewares/verifyToken.js'

const router = Router()

router.get('/customers', verifyToken, getCustomers)
router.get('/customers/search', verifyToken, searchCustomerByCode)

router.get('/sales', verifyToken, getSales)
router.get('/sales/report', verifyToken, getSalesReport)  
router.post('/sales', verifyToken, createSale)

export default router