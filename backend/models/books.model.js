const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title:     { type: String, required: true, unique : true },
  author:    { type: String, required: true },
  price:     { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

const Book = mongoose.model('Book', bookSchema);
module.exports = Book;