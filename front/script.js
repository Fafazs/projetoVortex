const form = document.getElementById("login");
const formBody = document.getElementById("body");
const radios = document.querySelectorAll('input[name="login"]');

function resetForm() {
    formBody.innerHTML = "";
}

radios.forEach(radio => {
    radio.addEventListener('change', function (event) {
        if (this.checked) {
            resetForm();
            console.log(`Opção ${this.value} selecionada`);

            
            if(this.value == "login"){
                console.log('Renderizar formulário de login');
                form.method = "GET"; 
                formBody.innerHTML = `
                    <h2>Login</h2>
                    <input type="text" name="usuario" placeholder="Usuário" required>
                    <input type="password" name="senha" placeholder="Senha" required>
                `;

            } else if(this.value == "cadastro"){
                console.log('Renderizar formulário de cadastro');
                form.method = "POST";
                formBody.innerHTML = `
                    <h2>Cadastro</h2>
                    <input type="text" name="usuario" placeholder="Usuário" required>
                    <input type="email" name="email" placeholder="Email" required>
                    <input type="password" name="senha" placeholder="Senha" required>
                    <input type="password" name="confirmarSenha" placeholder="Confirme a Senha" required>
                `;
            } else {
                resetForm();
                console.log('Nenhuma opção selecionada');
            }
        }
    });
});


radios[0].checked = true;
radios[0].dispatchEvent(new Event('change'));

