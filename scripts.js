// 1. Ouvir o evento de quando o usuário sair do campo de CEP
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    let cepInformado = elemento.value.replace(/\D/g, ""); // Remove tudo que não é número

    // 2. Validar esse CEP (precisa de 8 dígitos)
    if (cepInformado.length !== 8) {
        alert("CEP inválido! Informe um CEP com 8 dígitos.");
        return;
    }

    // 3. Buscar no ViaCEP
    // 3.1. Promessa de que o Fetch vai buscar esse recurso
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then((response) => response.json())
        .then((data) => {
            //3.2. Processamento da página
            if (!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;
            } else {
                alert("CEP não encontrado.");
            }
        })
        .catch((error) => console.error("Erro ao buscar o CEP:", error));
});