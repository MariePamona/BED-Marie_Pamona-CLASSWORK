const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getBookByIsbn(isbn) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request()
      .input('isbn', sql.Char(10), isbn)
      .query(
        'SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book WHERE ISBN = @isbn'
      );
    return result.recordset[0] || null;
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = { getBookByIsbn };