const express = require('express');
const router = express.Router();

let todos = [
    {id:1,task:'Say Hi To Myself',done:false},
    {id:2,task:'Brush Your teeth brother',done:true}
]

let currentId = 2;

router.get('/', (req,res,next) => {
    res.json(todos);
})

router.post('/', (req,res,next) => {
    const { task } = req.body;
    
    if (!task) return res.status(400).json({error:'Task is Required'});

    currentId++;
    const newToDo = {
        id:currentId,
        task:task,
        done:false
    }

    todos.push(newToDo);

    return res.status(201).json(newToDo);
});

router.delete('/', (req,res,next) => {
    const todoId = parseInt(req.params.id);


    const todoIndex = todos.findIndex(t => t.id === todoId);
    
    if (todoIndex === -1) return res.status(404).json({error:'cannot find the task'});

    todos.splice(todoIndex,1);

    return res.status(204).send();
})

module.exports = router;