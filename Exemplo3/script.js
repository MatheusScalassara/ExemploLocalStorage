const input = document.getElementById('task-input');
const botao = document.getElementById('add-task');
const listaTarefa = document.getElementById('task-list');

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function atualizarLista(){
    listaTarefa.innerHTML = '';
    tarefas.forEach(tarefa => {
        let itemTarefa = document.createElement('li')
        itemTarefa.innerHTML = tarefa
        listaTarefa.appendChild(itemTarefa);
    })
}

botao.addEventListener('click', () => {
    const tarefa = input.value;
    if (tarefa){
        tarefas.push(tarefa);
        localStorage.setItem('tarefas', JSON.stringify(tarefas))
        input.value = '';
        atualizarLista();
    }
})

atualizarLista();
