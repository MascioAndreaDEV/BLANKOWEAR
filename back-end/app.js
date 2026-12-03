import express from 'express'
import wearRouter from './Routes/wearRouter.js'
//Setup
const app = express()

const port = process.env.APP_POR || 3000

//MIDDLEWARE di setup
app.use(express.json());


//ROUTES
app.get('/', (req, res) => {
res.send('BLANKO Wear HomePage')
});

app.use('/SportsWear', wearRouter );


//LISTEN
app.listen(port, () => console.log(`'server started on http://localhost:${port}'`))






