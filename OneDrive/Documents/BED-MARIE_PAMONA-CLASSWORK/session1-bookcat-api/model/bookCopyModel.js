const sql = require('mssql');
const dbConfig = require('../dbConfig');

async function getCopy(isbn, copyNo) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request()
      .input('isbn', sql.Char(10), isbn)
      .input('copyNo', sql.TinyInt, copyNo)
      .query(
        'SELECT ISBN, CopyNo, RentalRate, Status, DateIn FROM BookCopy WHERE ISBN = @isbn AND CopyNo = @copyNo'
      );
    return result.recordset[0] || null;
  } finally {
    if (connection) await connection.close();
  }
}

async function addCopy(isbn, copyNo, rentalRate) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection.request()
      .input('isbn', sql.Char(10), isbn)
      .input('copyNo', sql.TinyInt, copyNo)
      .input('rentalRate', sql.SmallMoney, rentalRate)
      .query(`INSERT INTO BookCopy
                (ISBN, CopyNo, RentalRate, Status, DateIn)
              OUTPUT INSERTED.*
              VALUES (@isbn, @copyNo, @rentalRate, 'D',
                      CAST(GETDATE() AS date))`);
    return result.recordset[0] || null;
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = { getCopy, addCopy };