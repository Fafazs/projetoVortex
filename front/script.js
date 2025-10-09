const form = document.getElementById("login");
const formBody = document.getElementById("body");
const radios = document.querySelectorAll('input[name="login"]');
const profile = document.getElementById("profile");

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
                const token = localStorage.getItem("token");
                const h2 = document.createElement('h2');
                h2.textContent = "Login";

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

                const errorDiv = document.createElement('div');
                errorDiv.id = "errorLogin";
                errorDiv.style.color = "red";
                errorDiv.style.marginTop = "10px";

                //appending elements
                formBody.append(h2, inputEmail, inputPassword, errorDiv);

                // //preparing data
                const formInputs = [inputEmail, inputPassword];

                //disabling inputs function

                if (token) {

                    formInputs.forEach(input => input.disabled = true);

                }

                //form submission
                form.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    errorDiv.textContent = "";

                    //treating form data
                    const email = inputEmail.value.trim();
                    const password = inputPassword.value.trim();

                    if (!email || !password) {
                        errorDiv.textContent = "Preencha todos os campos.";
                        return;
                    }

                    //preparing data and sending request
                    const formData = {
                        email: email,
                        password: password
                    };

                    try {
                        const res = await fetch('http://localhost:3000/login', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(formData)
                        });

                        //handling response
                        const data = await res.json();
                        const token = data.token;

                        if (res.ok && token) {
                            localStorage.setItem("token", token);
                            formInputs.forEach(input => input.disabled = true);
                            alert(data.message || "Login realizado com sucesso!");
                            renderProfile();
                        } else {
                            errorDiv.textContent = data.message || "Credenciais inválidas.";
                        }

                        inputEmail.value = "";
                        inputPassword.value = "";
                    } catch (err) {
                        console.error('Erro na requisição:', err);
                        errorDiv.textContent = "Erro ao conectar ao servidor.";
                    }
                })

            } else if (this.value == "cadastro") {
                form.method = "POST";

                //creating elements
                const token = localStorage.getItem("token");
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

                const errorDiv = document.createElement('div');
                errorDiv.id = "errorRegister";
                errorDiv.style.color = "red";
                errorDiv.style.marginTop = "10px";

                //preparing data
                const formInputs = [inputName, inputEmail, inputPassword, inputConfirmPass, inputCode];

                //disabling inputs function

                if (token) {

                    formInputs.forEach(input => input.disabled = true);

                }

                //appending elements
                formBody.append(
                    h2,
                    inputName,
                    inputEmail,
                    inputPassword,
                    inputConfirmPass,
                    inputCode,
                    errorDiv
                );

                //form submission
                form.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    errorDiv.textContent = "";

                    //treating form data
                    const name = inputName.value.trim();
                    const email = inputEmail.value.trim();
                    const password = inputPassword.value.trim();
                    const confirmPass = inputConfirmPass.value.trim();
                    const inviteCode = inputCode.value.trim();

                    if (!name || !email || !password || !confirmPass) {
                        errorDiv.textContent = "Preencha todos os campos obrigatórios.";
                        return;
                    }

                    if (password !== confirmPass) {
                        errorDiv.textContent = "As senhas não coincidem.";
                        return;
                    }

                    const strongPassword = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;
                    if (!strongPassword.test(password)) {
                        errorDiv.textContent =
                            "A senha deve conter pelo menos 1 letra maiúscula e 1 caractere especial.";
                        return;
                    }

                    //preparing data and sending request


                    const formData = {
                        name: name,
                        email: email,
                        password: password,
                        inviteCode: inviteCode
                    };

                    try {
                        const res = await fetch('http://localhost:3000/register', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(formData)
                        });

                        //handling response
                        const data = await res.json();

                        if (res.ok) {
                            alert(data.message || "Cadastro realizado com sucesso!");
                            inputName.value = "";
                            inputEmail.value = "";
                            inputPassword.value = "";
                            inputConfirmPass.value = "";
                            inputCode.value = "";
                        } else {
                            errorDiv.textContent = data.message || "Erro ao cadastrar.";
                        }
                    } catch (err) {
                        console.error('Erro na requisição:', err);
                        alert('Erro ao fazer cadastro.');
                    }
                })
            } else {
                resetForm();
                console.log('Nenhuma opção selecionada');
            }
        }
    });
});

async function renderProfile() {
    const token = localStorage.getItem("token");
    const profile = document.getElementById("profile");

    if (!token) {
        alert("Você precisa estar logado!");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/profile", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await res.json();

        if (res.ok) {
            profile.classList.add("profile");

            // 1️⃣ Níveis por quantidade de usuários registrados
            const totalRegistered = data.user.usedBy ? data.user.usedBy.length : 0;
            let userLevel = "";
            switch (totalRegistered) {
                case 0: userLevel = "Novato"; break;
                case 1: userLevel = "Iniciante"; break;
                case 2: userLevel = "Aprendiz"; break;
                case 3: userLevel = "Intermediário"; break;
                case 4: userLevel = "Adept"; break;
                case 5: userLevel = "Avançado"; break;
                case 6: userLevel = "Expert"; break;
                case 7: userLevel = "Veterano"; break;
                case 8: userLevel = "Mestre"; break;
                case 9: userLevel = "Recrutador"; break;
                case 10: userLevel = "Recrutador Máximo"; break;
                default: userLevel = "Lenda"; // Para >10
            }

            // 2️⃣ Criando lista de usuários que usaram seu código
            let usedByHTML = "";
            if (data.user.usedBy && data.user.usedBy.length > 0) {
                usedByHTML = `
                    <ul>
                        ${data.user.usedBy.map(u => `<li>👤 ${u.name} (ID: ${u.id})</li>`).join("")}
                    </ul>
                `;
            } else {
                usedByHTML = `<p>Nenhum usuário utilizou seu código ainda.</p>`;
            }

            // 3️⃣ Montando o HTML da profile
            profile.innerHTML = `
                <div>
                    <h2>Bem-vindo, ${data.user.name}</h2>
                    <p>Email: ${data.user.email}</p>
                    <p>Seu código de convite: <strong>${data.user.userInviteCode}</strong></p>
                    <p>Nível atual: <strong>${userLevel}</strong> (${totalRegistered} ${totalRegistered === 1 ? "pessoa" : "pessoas"} registradas)</p>

                    <div>
                        <h3>Usuários que usaram seu código:</h3>
                        ${usedByHTML}
                    </div>

                    <button id="logoutBtn">Sair</button>
                </div>
            `;

            // 4️⃣ Logout
            document.getElementById("logoutBtn").addEventListener("click", () => {
                localStorage.removeItem("token");
                profile.classList.remove("profile");
                profile.innerHTML = "";
                alert("Você saiu da conta.");
            });

        } else {
            alert(data.message || "Erro ao carregar perfil.");
            localStorage.removeItem("token");
        }

    } catch (error) {
        console.error("Erro ao carregar perfil:", error);
        alert("Erro ao carregar perfil.");
    }
}

radios[0].checked = true;
radios[0].dispatchEvent(new Event('change'));
window.addEventListener("load", () => {
    localStorage.removeItem("token");
});

