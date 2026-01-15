const express = require ('express')
const studentRoutes = require('./routes/student.routes')
const app = express()
app.use (express.json)
app.use ('/students', studentRoutes);
app.get('/', (req,res) => {
    res.send('API Express funcionando')
})
module.exports = app                                    