const Joi = require('joi');
const bookModel = require('../model/bookModel');
const bookCopyModel = require('../model/bookCopyModel');

const addCopySchema = Joi.object({
  isbn: Joi.string().length(10).required(),
  copyNo: Joi.number().integer().min(1).max(255).required(),   // tinyint: 0 to 255
  rentalRate: Joi.number().min(2.5).required(),                 // CHECK (RentalRate >= 2.50)
});

// Fix-it:
// 1. Predict: 500 Database error.
// 2. Explain: bookCopyModel.addCopy fails on the INSERT statement because BookCopy has a foreign key constraint referencing Book(ISBN), and ISBN 0000000099 does not exist in Book. The SQL error jumps to catch and returns 500.
// 3. Fix: Add `const book = await bookModel.getBookByIsbn(value.isbn);` and `if (book === null) return res.status(404).json({ error: 'Not found' });` inside the try block right before `const existing = await bookCopyModel.getCopy(...)`.
async function createCopy(req, res) {
  const body = req.body || {};
  const { error, value } = addCopySchema.validate({
    isbn: req.params.isbn,
    copyNo: body.copyNo,
    rentalRate: body.rentalRate,
  });
  if (error) return res.status(400).json({ error: error.details[0].message });
  try {
    const book = await bookModel.getBookByIsbn(value.isbn);
    if (book === null) return res.status(404).json({ error: 'Not found' });

    const existing = await bookCopyModel.getCopy(value.isbn, value.copyNo);
    if (existing !== null) return res.status(409).json({ error: 'Copy already exists' });

    const copy = await bookCopyModel.addCopy(value.isbn, value.copyNo, value.rentalRate);
    res.status(201).json(copy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = {
  createCopy
};