const express = require("express");
const router = express.Router();


// GET ALL SERVICES
router.get('/servicios', async (req, res) => {
    try {
        let data;
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users')
        // console.log(respuesta)

        if (respuesta.ok) {
            data = await respuesta.json()
            console.log(data)
        }

        res.render('servicios.ejs', {
            titulo: 'Bienvenidos a nuestros servicios',
            title: 'nuestros servicios',
            servicios: data
        })

    } catch (error) {
        console.log(error)
    }

})



// GET A SERVICE BY ID
router.get('/servicios/:id', (req, res) => {

})
// GET A SERVICE BY NAME
// CREATE A SERVICE
router.post('/', (req, res) => {

})
// UPDATE A SERVICE 
router.put('/', (req, res) => {

})
// DELETE A SERVICE 
router.delete('/', (req, res) => {

})



module.exports = router;

