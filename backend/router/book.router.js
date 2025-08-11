const express =require("express");
const router = express.Router();
const {createBook, getBooks , getBooksById , deleteBook, updateBooks} = require("../controller/books.controller");
const {verifyJWT } = require("../middleware/verifyAuth.middleware");
const createBookSchema = require("../utils/bookValidator");
const {validate} = require("../middleware/validate.middleware")
// router.use(verifyJWT);


router.get("/books",getBooks); //public
router.post("/",verifyJWT,validate(createBookSchema) ,createBook);
router.get("/:id",getBooksById);   //public
router.put("/:id",verifyJWT ,updateBooks);   //admin
router.delete("/:id",verifyJWT ,deleteBook);    //admin


module.exports = router;

