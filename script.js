
function checkLogin() {
    const key = document.getElementById('key').value;
    const erro = document.getElementById('erro');

    if (key === "dzt2025") {
        window.location.href = "painel.html";
        return false;
    } else {
        erro.textContent = "Key inválida!";
        return false;
    }
}
