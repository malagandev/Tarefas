   let todas_tarefas = []

function adicionar(){

    

    const inputTarefa = document.getElementById("valordigitado"); 


    let tarefa = inputTarefa.value.trim();
    const mensagem_tarefa = document.getElementById("mensagem");

    if (tarefa == ""){
        const Tarefa_erro = "Digite uma tarefa!";
        mensagem_tarefa.textContent = Tarefa_erro;
        mensagem_tarefa.style.color = "#a34743";
        return;
    }

    else {
        const Tarefa_adicionada = "Tarefa Adicionada com sucesso!"
    mensagem_tarefa.textContent = Tarefa_adicionada;
    mensagem_tarefa.style.color = "#0c6b22";
    todas_tarefas.push(tarefa)
    renderizarTarefas()
    }
   

    // estavam aqui
    
    

    inputTarefa.value = "";
}

function renderizarTarefas(){
    const listaTarefas = document.getElementById("listaTarefas");
    listaTarefas.innerHTML = ""
    for(let i=0;i < todas_tarefas.length;i++){
        
    let novaTarefa = document.createElement("li");
    novaTarefa.textContent = todas_tarefas[i];

    
    let botaoRemover = document.createElement("button");
    botaoRemover.className = "remover";
    botaoRemover.textContent = "Remover"
    novaTarefa.appendChild(botaoRemover);
    botaoRemover.onclick = () => removerTarefa(i);

    let botaoEditar = document.createElement("button");
    botaoEditar.className = "Editar";
    botaoEditar.textContent = "Editar"
    novaTarefa.appendChild(botaoEditar);
    botaoEditar.onclick = () => EditarTarefa(i);

    listaTarefas.appendChild(novaTarefa);


    console.log(todas_tarefas[i]);
    }

    
}

function removerTarefa(i){

    todas_tarefas.splice(i, 1);
    renderizarTarefas();
}

function EditarTarefa(i){

    Editando_Tarefa = prompt("Edite a Tarefa: ")
    if (Editando_Tarefa.trim() !== ""){

        todas_tarefas[i] = Editando_Tarefa;
        renderizarTarefas();

    }
}

function LimparLista(){
    todas_tarefas.length = 0;
    renderizarTarefas();
    const mensagem_tarefa = document.getElementById("mensagem");
    mensagem_tarefa.textContent = "Lista de tarefas limpa com sucesso!"

}