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


            if (this.value == "login") {
                console.log('Renderizar formulário de login');
                form.method = "GET";
                formBody.innerHTML = `
                    <h2>Login</h2>
                    <input type="text" id="nome" name="usuario" placeholder="Usuário" required>
                    <input type="password" id="senha" name="senha" placeholder="Senha" required>
                `;
                const form = document.getElementById("form");

                form.addEventListener('submit', async (e) => {
                    e.preventDefault();

                    const name = document.getElementById('name').value;
                    const password = document.getElementById('password').value;

                    try {
                        const resposta = await fetch('http://localhost:3000/login', {
                            method: 'GET',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ name, password })
                        });

                        const dados = await resposta.json();
                        alert(dados.mensagem);
                        name.value = "";
                        password.value = "";
                    } catch (erro) {
                        console.error('Erro na requisição:', erro);
                        alert('Erro ao fazer login.');
                    }
                })

            } else if (this.value == "cadastro") {
                console.log('Renderizar formulário de cadastro');
                form.method = "POST";
                formBody.innerHTML = `
                    <h2>Cadastro</h2>
                    <input type="text" id="name" name="usuario" placeholder="Usuário" required>
                    <input type="email" id="email" name="email" placeholder="Email" required>
                    <input type="password" id="password" name="senha" placeholder="Senha" required>
                    <input type="password" id="confirmPass" name="confirmarSenha" placeholder="Confirme a Senha" required>
                `;
                const form = document.getElementById("form");

                form.addEventListener('submit', async (e) => {
                    e.preventDefault();

                    const name = document.getElementById('name').value;
                    const email = document.getElementById('email').value;
                    const password = document.getElementById('password').value;
                    const confirmPass = document.getElementById('confirmPass').value;

                    try {
                        const resposta = await fetch('http://localhost:3000/cadastro', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ name, email, password})
                        });

                        const dados = await resposta.json();
                        alert(dados.mensagem);
                        name.value = "";
                        email.value = "";
                        password.value = "";
                        confirmPass.value = "";
                    } catch (erro) {
                        console.error('Erro na requisição:', erro);
                        alert('Erro ao fazer login.');
                    }
                })
            } else {
                resetForm();
                console.log('Nenhuma opção selecionada');
            }
        }
    });
});


radios[0].checked = true;
radios[0].dispatchEvent(new Event('change'));

