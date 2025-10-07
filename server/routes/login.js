const express = require('express');
const router = express.Router();

router.get('/login', (req, res) => {
    const { usuario, senha } = req.query;
    console.log('🔐 Tentativa de login (GET):', { usuario, senha });
    
    res.json({
        success: true,
        message: 'Rota de login (GET) funcionando!',
        usuario: usuario,
        method: 'GET'
    });
});

module.exports = router;