const express = require('express');
const path = require('path');
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function myLogger(req, res, next) {
  console.log(req.method + ' ' + req.url + ' - ' + new Date());
  next();
}
app.use(myLogger);

app.get('/', function(req, res) {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/user', function(req, res) {
  const name = req.body.name;
  const email = req.body.email;
  if (!name || !email) {
    return res.status(400).send('Name and email are required!');
  }
  res.send('Hello, ' + name + '!');
});

app.get('/user/:id', function(req, res) {
  const userId = req.params.id;
  res.send('User ' + userId + ' profile');
});

app.listen(PORT, function() {
  console.log('Server running on http://localhost:' + PORT);
});
