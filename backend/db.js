const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'benserverplex.ddns.net',
  user: 'alunos',
  password: 'senhaAlunos',
  database: 'web_03tb'
});

connection.connect(err => {
  if (err) throw err;
  console.log('Conectado ao banco de dados!');
});

module.exports = connection;
