const Book = require("../models/bookModel");

function getBooks(req, res) {
  Book.find({})
    .then((result) => res.render("books", { books: result }))
    .catch((error) => {
      console.error(error);
      res.end("Error occured while fetching the books :(");
    });
}

function postBook(req, res) {
  let book = req.body;
  book = new Book(book);
  book.save().then((result) => res.redirect("/books"));

}

function putBook(req, res) {
  console.log("PUT BOOK");
}

const deleteBook = async (req, res) => {
  const id = req.params.id;

  
};
module.exports = { getBooks, postBook, putBook };
