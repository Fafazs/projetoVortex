const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const body = req.body;
    const name = body.name;
    const email = body.email;
    const password = body.password;
    console.log('📝 Tentativa de cadastro:', { name, email, password });
    
    res.json({
        message: 'Usuário cadastrado com sucesso!',
    });
});

module.exports = router;