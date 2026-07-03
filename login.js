window.onload = function () {

    if (localStorage.getItem("logado") === "true") {
        window.location.href = "home.html";
    }

};

document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
    const lembrar = document.getElementById("lembrar").checked;

    if(usuario === "admin" && senha === "123"){

        if(lembrar){
            localStorage.setItem("logado", "true");
        }

        window.location.href = "home.html";

    }else{

        alert("Usuário ou senha inválidos.");

    }

});