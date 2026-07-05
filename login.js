function entrar() {

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario === "admin" && senha === "123") {

        // Sempre cria uma sessão
        sessionStorage.setItem("logado", "true");

        // Salva permanentemente apenas se marcar a opção
        if (document.getElementById("lembrar").checked) {
            localStorage.setItem("logado", "true");
        } else {
            localStorage.removeItem("logado");
        }

        window.location.href = "ex.html";

    } else {

        alert("Usuário ou senha incorretos.");

    }
}

// Verifica se o usuário já está logado
if (
    sessionStorage.getItem("logado") === "true" ||
    localStorage.getItem("logado") === "true"
) {
    window.location.href = "ex.html";
}