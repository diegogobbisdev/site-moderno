// ==== MENU MOBILE ==== //
const menuToggle = document.getElementById("menu-toggle");
const navMobile = document.getElementById("nav-mobile");

menuToggle.addEventListener("click", () => {
    navMobile.classList.toggle("active");
});

// Fecha o menu ao clicar em um link
document.querySelectorAll(".nav-link-mobile").forEach(link => {
    link.addEventListener("click", () => {
        navMobile.classList.remove("active");
    });
});

// ==== SCROLL SUAVE ==== //
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

// ==== VALIDAÇÃO FORMULÁRIO ==== //
const form = document.getElementById("registerForm");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita envio sem validação

    let isValid = true;

    // Campos
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    // Mensagens de erro
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    // Reset mensagens
    [nameError, emailError, phoneError, passwordError, confirmPasswordError].forEach(el => el.textContent = "");

    // Validação Nome
    if (name.value.trim().length < 3) {
        nameError.textContent = "Digite seu nome completo.";
        isValid = false;
    }

    // Validação Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        emailError.textContent = "Digite um e-mail válido.";
        isValid = false;
    }

    // Validação Telefone (formato simples)
    const phoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
    if (!phoneRegex.test(phone.value.trim())) {
        phoneError.textContent = "Digite um telefone válido. Ex: (11) 99999-9999";
        isValid = false;
    }

    // Validação Senha
    if (password.value.length < 6) {
        passwordError.textContent = "A senha deve ter pelo menos 6 caracteres.";
        isValid = false;
    }

    // Confirmar Senha
    if (password.value !== confirmPassword.value) {
        confirmPasswordError.textContent = "As senhas não coincidem.";
        isValid = false;
    }

    // Se tudo estiver certo
    if (isValid) {
        alert("✅ Cadastro realizado com sucesso!");
        form.reset();
    }
});
