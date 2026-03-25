const input = document.getElementById('inputTarefa')
const btnAdicionar = document.getElementById('btnAdicionar')
const lista = document.getElementById('lista')

const btnTodas = document.getElementById('todas')
const btnPendentes = document.getElementById('pendentes')
const btnConcluidas = document.getElementById('concluidas')

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
let filtro = 'todas'

const removerTarefa = (index) => {
    tarefas.splice(index, 1)
    salvar()
}

const toggleTarefa = (index) => {
    tarefas[index].concluida = !tarefas[index].concluida
    salvar()
}

const salvar = () => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
    atualizarLista()
}

const tarefasFiltradas = () => {
    if (filtro === 'pendentes') {
        return tarefas.filter(t => !t.concluida)
    }
    if (filtro === 'concluidas') {
        return tarefas.filter(t => t.concluida)
    }
    return tarefas
}

const atualizarLista = () => {
    lista.innerHTML = ''

    tarefasFiltradas().forEach((tarefa, index) => {
        const li = document.createElement('li')
        li.textContent = tarefa.texto

        if (tarefa.concluida) {
            li.style.textDecoration = 'line-through'
        }

        const btnConcluir = document.createElement('button')
        btnConcluir.textContent = '✔'
        btnConcluir.addEventListener('click', () => toggleTarefa(index))

        const btnRemover = document.createElement('button')
        btnRemover.textContent = '🗑'
        btnRemover.addEventListener('click', () => removerTarefa(index))

        li.appendChild(btnConcluir)
        li.appendChild(btnRemover)

        lista.appendChild(li)
    })
}

btnAdicionar.addEventListener('click', () => {
    const texto = input.value.trim()

    if (texto) {
        tarefas.push({
            texto: texto,
            concluida: false
        })

        input.value = ''
        salvar()
    }
})

btnTodas.addEventListener('click', () => {
    filtro = 'todas'
    atualizarLista()
})

btnPendentes.addEventListener('click', () => {
    filtro = 'pendentes'
    atualizarLista()
})

btnConcluidas.addEventListener('click', () => {
    filtro = 'concluidas'
    atualizarLista()
})

atualizarLista()

const body = document.querySelector('body')
const btnTema = document.getElementById('tema')

function atualizarTema(tema) {
    if (tema === 'dark') {
        body.classList.add('dark-mode')
        body.classList.remove('light-mode')
    } else {
        body.classList.add('light-mode')
        body.classList.remove('dark-mode')
    }

    localStorage.setItem('tema', tema)
}

const temaSalvo = localStorage.getItem('tema') || 'light'
atualizarTema(temaSalvo)

btnTema.addEventListener('click', () => {
    const temaAtual = localStorage.getItem('tema')

    if (temaAtual === 'dark') {
        atualizarTema('light')
    } else {
        atualizarTema('dark')
    }
})