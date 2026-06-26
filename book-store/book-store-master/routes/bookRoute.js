const express = require("express");
const bookRoute = express.Router();

const {
  getBooks,
  postBook,
  putBook,
  deleteBook, 
} = require("../controllers/bookControllers");

bookRoute
  .route("/")
  .get(getBooks)
  .post(postBook)
  .put(putBook)
  .delete(deleteBook); 

module.exports = bookRoute;