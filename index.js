const express = require('express');
const tareasRouter = require('./routes');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Servidor atmos funcionando');
});

app.use(express.json());

app.use('/tareas', tareasRouter);
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
