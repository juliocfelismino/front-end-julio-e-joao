

function mostrarCadastro() {

  document.getElementById("login-section").style.display = "none";

  document.getElementById("cadastro-section").style.display = "flex";
}




function mostrarLogin() {

  document.getElementById("cadastro-section").style.display = "none";

  document.getElementById("login-section").style.display = "flex";
}



function fazerCadastro() {

  let nome = document.getElementById("cadastro-nome").value;

  let usuario = document.getElementById("cadastro-usuario").value;

  let idade = document.getElementById("cadastro-idade").value;

  let email = document.getElementById("cadastro-email").value;

  let nascimento = document.getElementById("cadastro-nascimento").value;

  let senha = document.getElementById("cadastro-senha").value;


  if (
    nome == "" ||
    usuario == "" ||
    idade == "" ||
    email == "" ||
    nascimento == "" ||
    senha == ""
  ) {

    document.getElementById("cadastro-erro").innerText =
      "Preencha todos os campos.";

    return;
  }


  let dados = {

    nome: nome,

    usuario: usuario,

    idade: idade,

    email: email,

    nascimento: nascimento,

    senha: senha

  };


  localStorage.setItem(
    "usuario",
    JSON.stringify(dados)
  );


  alert("Cadastro realizado com sucesso!");


  mostrarLogin();
}




function fazerLogin() {

  let identificador =
    document.getElementById("login-identificador").value;

  let senha =
    document.getElementById("login-senha").value;


  let dados =
    JSON.parse(localStorage.getItem("usuario"));


  if (
    dados &&
    (
      identificador == dados.email ||
      identificador == dados.usuario
    ) &&
    senha == dados.senha
  ) {

    alert("Login realizado com sucesso!");

  } else {

    document.getElementById("login-erro").innerText =
      "Email, usuário ou senha incorretos.";

  }

}
