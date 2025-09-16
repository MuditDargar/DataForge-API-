const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'mudit', 
  password: '22222222',
  database: 'companyDB'
});

db.connect((err) => {
  if (err) {
    console.error('DB connection failed:', err);
    return;
  }
  console.log('MySQL Connected...');
});

module.exports = db;
