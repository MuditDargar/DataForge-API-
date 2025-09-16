const db = require('../db');


const addMaster = (req, res) => {
  const { UserName, company, position, status } = req.body;

  if (!UserName || !company || !position) {
    return res.status(400).json({ message: 'UserName, company, and position are required' });
  }

  const sql =
    'INSERT INTO Master (UserName, company, position, status) VALUES (?, ?, ?, ?)';
  db.query(sql, [UserName, company, position, status || 'active'], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({
      id: result.insertId,
      UserName,
      company,
      position,
      status: status || 'active',
      message: 'Master entry added successfully'
    });
  });
};


const getMasters = (req, res) => {
  db.query('SELECT * FROM Master', (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};


const updateMasterStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['active', 'inactive'].includes(status)) {
    return res.status(400).json({ message: 'Status must be active or inactive' });
  }

  const sql = 'UPDATE Master SET status = ? WHERE id = ?';
  db.query(sql, [status, id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ id, status, message: 'Master status updated successfully' });
  });
};

module.exports = { addMaster, getMasters, updateMasterStatus };
