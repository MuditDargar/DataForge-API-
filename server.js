const express = require('express');
const bodyParser = require('body-parser');
const masterRoutes = require('./routes/masterRoutes');
const userRoutes = require('./routes/userRoutes');
const app = express();

app.use(bodyParser.json());


app.use('/api/master', masterRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => res.send('API Running'));

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
