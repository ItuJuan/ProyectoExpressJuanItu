const express = require('express');
const router = express.Router();
const tareas = require('./data');

router.get('/', (req, res) => {
    res.status(200).json(tareas);
});

router.get('/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);

    if(!tarea){
        return res.status(404).json({ message: 'Tarea no encontrada' });    
    }
    res.status(200).json(tarea);
});

module.exports = router;
