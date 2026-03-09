const express = require('express');
const app = express();

app.set('view engine','ejs');

const wordRouter = require('./routes/words');

app.use('/words', wordRouter);

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});