const express = require('express')
const app = express();
let persons = require('./persons')

app.use(express.json())

app.get('/api/persons',(request,response)=>{
    response.json(persons)
    console.log(persons)
})

app.get('/api/info', (request,response)=>{
    const numberOfPersons = persons.length;
    const date = new Date()
    response.send(`
        <p>Phonebook has info for ${numberOfPersons} people</p>
        <br>
        <p>${date}</p>
        `)
})

app.get('/api/persons/:id',(request,response)=>{
    const id = Number(request.params.id)
    const person = persons.find(note => note.id===id)
    if(person){
        response.json(person)
    }
    else{
        response.status(404).end()
    }
})

app.delete('/api/persons/:id',(request,response)=>{
    const id = Number(request.params.id)
    persons = persons.filter(person => person.id != id)
    console.log(persons)
    response.status(204).end()
})

app.post('/api/persons',(request,response) => {
    
    const person = request.body;
    const maxId = persons.length > 0 ? Math.max(...persons.map(p=>p.id)) : 0
    
    if (!person.name || !person.number){
        return response.status(400).json({error: 'todos los campos deben estar llenos'})
    }
    nameExist= persons.find(p => p.name === person.name)
    if (nameExist){
        return response.status(400).json({error: 'El nombre debe ser unico'})
    }
    
    
    person.id= maxId + 1
    const newPerson = {
        id:maxId +1,
        name:person.name,
        number:person.number
    }
    persons = persons.concat(newPerson)
    console.log(newPerson)
    return response.json(newPerson)
    
})

const PORT = 3001;
app.listen(PORT, () =>{
    console.log(`servidor corriendo en el puerto ${PORT}`)
} )
