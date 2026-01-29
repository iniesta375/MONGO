const express = require('express')
const app = express()
require('dotenv').config()
const mongoose = require('mongoose')

const port = process.env.PORT
const MONGO_URI = process.env.URI

app.set('view engine', 'ejs')
app.use(express.urlencoded({extended: true}))

mongoose.connect(MONGO_URI)
.then(() => {
    console.log('DB is connected');
})
.catch((err)=> {
    console.log('DB failed to connect:', err);
        
})

app.get('/', (req, res) => {
    res.send({message: "Slash has been accessed"})
})

app.get('/signUp', (req, res) => {
    res.render('signUp')
})

app.get('/signIn', (req, res) => {
    res.render('signIn')
})

app.post("/login", (req, res) => {
    console.log(req.body);
    res.redirect("/dashboard")
})

app.get('/dashboard', (req, res) => {
    const userData = {
        fullname: "Inioluwa",
        activeCount: 0,
        expiringSoon: 0,
        totalSavings: 0,
        items: [] // Empty array so the loop doesn't crash
    };

    res.render('dashboard', { user: userData });
})


app.listen(port, ()=> {
    console.log(`Lift off! Server is running on port ${port}`);
    
})