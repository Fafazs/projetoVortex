const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
    const body = req.body;
    const name = body.name;
    const password = body.password;
    console.log('🔐 Tentativa de login (GET):', { name, password });
    
    res.json({
        message: 'Rota de login (GET) funcionando!',

    });
});

module.exports = router;