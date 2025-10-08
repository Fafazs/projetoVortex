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
            if (this.value == "login") {
                form.method = "POST";

                //creating elements
                const h2 = document.createElement('h2');
                h2.textContent = "Login";
                const inputName = document.createElement('input');
                inputName.type = "text";
                inputName.id = "name";
                inputName.name = "user";
                inputName.placeholder = "Usuário";
                inputName.required = true;
                const inputPassword = document.createElement('input');
                inputPassword.type = "password";
                inputPassword.id = "password";
                inputPassword.name = "password";
                inputPassword.placeholder = "Senha";
                inputPassword.required = true;

                //appending elements
                formBody.appendChild(h2);
                formBody.appendChild(inputName);
                formBody.appendChild(inputPassword);
                
                form.addEventListener('submit', async (e) => {
                    e.preventDefault();

                    const formData = {
                        name: inputName.value,
                        password: inputPassword.value
                    };

                    try {
                        const res = await fetch('http://localhost:3000/login', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(formData)
                        });

                        const data = await res.json();
                        alert(data.menssage);
                        inputName.value = "";
                        inputPassword.value = "";
                    } catch (erro) {
                        console.error('Erro na requisição:', erro);
                        alert('Erro ao fazer login.');
                    }
                })

            } else if (this.value == "cadastro") {
                form.method = "POST";
                //creating elements
                const h2 = document.createElement('h2');
                h2.textContent = "Cadastro";
                const inputName = document.createElement('input');
                inputName.type = "text";
                inputName.id = "name";
                inputName.name = "user";
                inputName.placeholder = "Nome de Usuário";
                inputName.required = true;
                const inputEmail = document.createElement('input');
                inputEmail.type = "email";
                inputEmail.id = "email";
                inputEmail.name = "email";
                inputEmail.placeholder = "Email";
                inputEmail.required = true;
                const inputPassword = document.createElement('input');
                inputPassword.type = "password";
                inputPassword.id = "password";
                inputPassword.name = "password";
                inputPassword.placeholder = "Senha";
                inputPassword.required = true;
                const inputConfirmPass = document.createElement('input');
                inputConfirmPass.type = "password";
                inputConfirmPass.id = "confirmPass";
                inputConfirmPass.name = "confirmPass";
                inputConfirmPass.placeholder = "Confirme a Senha";
                inputConfirmPass.required = true;
                const inputCode = document.createElement('input');
                inputCode.type = "text";
                inputCode.id = "code";
                inputCode.name = "code";
                inputCode.placeholder = "Código de Convite (opcional)";
                inputCode.required = false;

                //appending elements
                formBody.appendChild(h2);
                formBody.appendChild(inputName);
                formBody.appendChild(inputEmail);
                formBody.appendChild(inputPassword);
                formBody.appendChild(inputConfirmPass);
                formBody.appendChild(inputCode);
            

                form.addEventListener('submit', async (e) => {
                    e.preventDefault();

                    const formData = {
                        name: inputName.value,
                        email: inputEmail.value,
                        password: inputPassword.value,
                        inviteCode: inputCode.value
                    };

                    try {
                        const res = await fetch('http://localhost:3000/register', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(formData)
                        });

                        const data = await res.json();
                        alert(data.message);
                        inputName.value = "";
                        inputEmail.value = "";
                        inputPassword.value = "";
                        inputConfirmPass.value = "";
                        inputCode.value = "";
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

