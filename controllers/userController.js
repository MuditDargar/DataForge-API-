const db = require('../db');


const addUser = (req, res) => {
  const { UserName, customer_id, status } = req.body;

  if (!UserName) {
    return res.status(400).json({ message: 'UserName is required' });
  }

  if (customer_id) {
    
    db.query('SELECT id FROM Master WHERE id = ?', [customer_id], (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      if (result.length === 0) {
        return res.status(400).json({ message: 'Invalid customer_id. No Master entry found.' });
      }
      insertUser(UserName, customer_id, status, res);
    });
  } else {
    insertUser(UserName, null, status, res);
  }
};

function insertUser(UserName, customer_id, status, res) {
  const sql = 'INSERT INTO User (UserName, customer_id, status) VALUES (?, ?, ?)';
  db.query(sql, [UserName, customer_id, status || 'active'], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({
      Userid: result.insertId,
      UserName,
      customer_id,
      status: status || 'active',
      message: 'User added successfully'
    });
  });
}


const getUsers = (req, res) => {
  const sql = `
    SELECT 
      u.Userid,
      u.UserName AS UserUserName,
      u.status AS UserStatus,
      u.customer_id,
      m.UserName AS MasterUserName,
      m.company,
      m.position,
      m.status AS MasterStatus
    FROM User u
    LEFT JOIN Master m ON u.customer_id = m.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};


const updateUserStatus = (req, res) => {
  const { Userid } = req.params;
  const { status } = req.body;

  if (!['active', 'inactive'].includes(status)) {
    return res.status(400).json({ message: 'Status must be active or inactive' });
  }

  const sql = 'UPDATE User SET status = ? WHERE Userid = ?';
  db.query(sql, [status, Userid], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ Userid, status, message: 'User status updated successfully' });
  });
};

module.exports = { addUser, getUsers, updateUserStatus };
