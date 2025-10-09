import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT;

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

//router
import login from './routes/login.js';
import cadastro from './routes/register.js';
import getUsers from './routes/users.js';
import profile from './routes/profile.js';

app.use('/profile', profile);
app.use('/login', login);
app.use('/register', cadastro);
app.use('/users', getUsers);

app.listen(port, () =>{
    console.log(`Servidor rodando em http://localhost:${port}`);
})