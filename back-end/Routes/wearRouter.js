import express from 'express'

const router = express.Router()

// WEAR / PATH


// WEAR INDEX (READ)

router.get('/', () => {
    res.send('lista completa SportsWear')
})


//SHOW

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    res.send (`'Dettaglio del prodotto sportsear con id n ${id}'`)
    
})


//STORE



//UPDATE

//DESTROY




export default router