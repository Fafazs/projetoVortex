const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

//router
const loginRouter = require('./routes/login.js');
const cadastroRouter = require('./routes/cadastro.js');
app.use('/login', loginRouter);
app.use('/cadastro', cadastroRouter);

app.listen(port, () =>{
    console.log(`Servidor rodando em https://localhost:${port}`);
})