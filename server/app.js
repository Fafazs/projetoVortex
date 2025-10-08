const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;


app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

//router
const loginRouter = require('./routes/login.js');
const cadastroRouter = require('./routes/register.js');
app.use('/login', loginRouter);
app.use('/register', cadastroRouter);

app.listen(port, () =>{
    console.log(`Servidor rodando em http://localhost:${port}`);
})