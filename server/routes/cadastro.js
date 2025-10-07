const express = require('express');
const router = express.Router();

router.post('/register', (req, res) => {
    const { usuario, email, senha, confirmarSenha } = req.body;
    console.log('📝 Tentativa de cadastro:', { usuario, email });
    
    res.json({
        success: true,
        message: 'Usuário cadastrado com sucesso!',
        usuario: usuario,
        email: email
    });
});

module.exports = router;