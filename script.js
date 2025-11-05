// Criando a ligação com o html, para guarda as informações inseridas do formulario, para poder conectar com o email, atraves do site: EmailJS

// inicializando (init) o emailsj com um token (public key), que esstra no site emailjs ao clicar no nosso nome.
//Que esta no html
// Senha substituida pelo codigo do * env.js * ** wino
  emailjs.init(window.env.EMAIL_PUBLIC_KEY);

// Criando Função/funciont para enviar formulario por email - cria uma funcção que empede a pagina  de carregar antes de enviar o formulario (e) = (event)
function enviarFormulario(e)
{
    // Impede a página de recarregar quando o formulario for enviado
    e.preventDefault();

    // pegando os campos do formulario por ID e armazenando em variaveis
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    let resposta = document.getElementById("resposta");
    let form = document.getElementById("form");

    // Conectando o servidor do email - primeiro "service_jnjur4t" meu id do email, segundo "template_mwrxusw"  id do contato
    // envia o email usando o:
        // service_id
        // templete_id
        // campos do email
        // Senha subistituiada pelo codigo/senha segura do * env.ja *
    emailjs.send(window.env.EMAIL_SERVICE_ID, window.env.EMAIL_TEMPLATE_ID_ADMIN,
    {
        // Campos que seram prenchidos
        nome: nome,
        email: email,
        mensagem: mensagem
    });

    emailjs.send(window.env.EMAIL_SERVICE_ID, window.env.EMAIL_TEMPLETE_ID_REPLY,
    {
        // Parametros
        nome: nome,
        email: email

    });

    //alert("Sua mensagem foi enviada com sucesso! Aguarde nosso retorno");

    // Vai inserir dentro do paragrafo <p> do (HTML) o texto apos enviar a mensagem
    resposta.innerHTML = "Sua mensagem foi enviada com sucesso! Aguarde nosso retorno";

    //Limpa os campos do formulário 
    form.reset();
}