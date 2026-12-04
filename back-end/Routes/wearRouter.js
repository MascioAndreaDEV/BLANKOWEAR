import express from 'express'

const router = express.Router()

// WEAR / PATH


// WEAR INDEX (READ)

router.get('/', (req, res) => {
    res.send('lista completa SportsWear')
})


//SHOW

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    res.send (`'Dettaglio del prodotto sportsear con id n ${id}'`)
    
})


//STORE

router.post('/createPost', (req, res) => {
    const body = req.body;
    console.log(body);
    res.send('creazione nuovo prodotto sportswear')
})


//UPDATE

router.patch('/:id', (req, res) => {
    const id = req.params.id

    res.send(`modifica del prodotto SportsWear con id n ${id}`)
})

//DESTROY
router.delete('/:id', (req, res) => {
    const id = req.params.id;

    res.send(`eliminzioe prodotto SportsWear con id ${id}`)
})



export default router