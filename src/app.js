const express = require('express');
const morgan = require('morgan');
const router = require('./routes/index.js');

const app = express();
const port = 3000;


//Middlware to parse JSON bodies
app.use(express.json());

//Middlware to parse JSON bodies
app.use(express.urlencoded({extended: true}));

//Middlware to log requests
app.use(morgan('dev'));

//use the routes
app.use(router);


//sample route
app.get('/', (req,res) => {
    res.send('Hello World!');
});

//start the server

app.listen(port, () => {
    console.log(`Seerver is running at http://localhost:${port}`);
});

module.exports = app;




