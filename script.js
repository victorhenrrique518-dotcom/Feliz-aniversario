
const output = document.getElementById("output");
const commandInput = document.getElementById("command");


const startupMessages = [
    "SISTEMA DE MENSAGENS DE VARIANTES DA AVT",
    "Copyright (C) 1985",
    "",
    "Inicializando sistema...",
    "Verificando arquivos...",
    "Conexao estabelecida.",
    "",
    "Uma transmissao desconhecida foi encontrada.",
    "",
    "Para: [A maior fã do Guns N' Roses que eu ja vi.]",
    "ORIGEM: 30/12/1985",
    "ASSUNTO: Seu Aniversario .",
    "",
    "Digite maju para acessar a transmissao."
];


let messageIndex = 0;

function startup() {

    if (messageIndex < startupMessages.length) {

        output.innerHTML +=
            startupMessages[messageIndex] + "\n";

        messageIndex++;

        setTimeout(startup, 500);

    } else {

        commandInput.focus();

    }

}


function executeCommand(command) {

    const cmd = command.toLowerCase().trim();

    output.innerHTML +=
        "\nUSER@FMS:~$ " + command + "\n";

    if (cmd === "maju") {

        output.innerHTML +=
            "\nACESSANDO ARQUIVO...\n" +
            "VERIFICANDO TRANSMISSAO...\n\n" +
            "MEMORIA_001 ENCONTRADA.\n\n" +

            "Feliz aniversario Maju!!!! " +
            "Po serio, que não so esse dia, mas todos sejam especial igual como você é para todo mundo .\n\n" +

            "Eu quero te agradecr por todas nossas conversas, e ate mesmo por quanto você ja me ajudou sem nem perceber ." +
            "Eu te desejo so o melhor para esse Seu novo ano, e mesmo que as vezes você duvide, você vai conseguir enfrentar todos os problemas que vier .\n\n " +
            "Eu te acho incrivel Maju, eu curto demais nossas conversas kkk.\n\n" +
            "Nunca duvide de você mesma, você é muito mais forte do que imagina, e eu tenho certeza que ainda vai conseguir conquistar tudo que deseja .\n\n" +
            "Pode sempre contar comigo, para desabafar ou qualquer outra coisa.\n\n" + 
            "Que essa sua nova fase seja a melhor possivel .\n\n" + 
            "Esta mensagem foi preparada especialmente " +

            "para voce.\n\n" +

            "FIM DA TRANSMISSAO.\n\n" +

            "PRESSIONE ENTER PARA ENCERRAR A TRANSMISSAO.";

        commandInput.dataset.waiting = "true";

    } else if (cmd !== "") {

        output.innerHTML +=
            "\nERRO: Comando nao reconhecido.\n" +
            "Verifique o comando e tente novamente.\n";

    }

    output.scrollTop = output.scrollHeight;

}


commandInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {


        if (commandInput.dataset.waiting === "true") {

            output.innerHTML = "";

            output.innerHTML =
                "FUTURE MESSAGE SYSTEM\n" +
                "TRANSMISSAO ENCERRADA.\n\n" +
                "Obrigado por fazer parte dessa historia.\n\n" +
                "CONEXAO FINALIZADA.";

            commandInput.dataset.waiting = "false";

            commandInput.value = "";

            return;

        }


        const command = commandInput.value;

        executeCommand(command);

        commandInput.value = "";

    }

});


startup();

