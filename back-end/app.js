import express from 'express'

//Setup
const app = express()

const port = process.env.APP_POR || 3000

//MIDDLEWARE di setup



//ROUTES
app.get('/', (req, res) => {
res.send('BLANKO Wear HomePage')
});


//LISTEN
app.listen(port, () => console.log(`'server started on http://localhost:${port}'`))






