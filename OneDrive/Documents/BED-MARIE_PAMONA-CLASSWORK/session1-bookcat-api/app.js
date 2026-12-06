const express = require('express');
const sql = require('mssql');
const app = express();
app.get('/', (req, res) => {
res.send('Welcome to the Book Category API');
});
app.get('/categories', (req, res) => {
res.json([
{ id: 1, name: 'Fiction' },
{ id: 2, name: 'Non-Fiction' },
{ id: 3, name: 'Biography' }
]);
});
app.get('/about', (req, res) => {
  res.send('Hi, I am a web development student learning backend programming with Node.js and Express. I enjoy building APIs and solving coding challenges. In my free time, I like exploring new technologies.');
});



app.listen(3000, () => {
console.log('Listening on port 3000');
});