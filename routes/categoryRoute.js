const express = require('express')
const { addCategory, getAllCategories, getCategoryDetails, updateCategory, deleteCategory } = require('../controllers/categoryController')
const { checkLogin, isAdmin } = require('../middlewares/authController')
const { categoryAddRules, validate, categoryUpdateRules } = require('../middlewares/validationScript')

const router = express.Router()

router.post('/addcategory',checkLogin, isAdmin,categoryAddRules,validate, addCategory)
router.get('/getallcategories', getAllCategories)
router.get('/getcategorydetails/:id', getCategoryDetails)
router.put('/updatecategory/:id',checkLogin, isAdmin, categoryUpdateRules,validate,updateCategory)
router.delete('/deletecategory/:id',checkLogin, isAdmin, deleteCategory)

// router.post('/category', addCategory)
// router.get('/category',getAllCategories)
// router.get('/category/:id', getCategoryDetails)
// router.put('/category/:id', updateCategory)
// router.delete('/category/:id', deleteCategory)

// router.get('/', addCategory)

module.exports = router