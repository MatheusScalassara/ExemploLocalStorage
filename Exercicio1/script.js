const input = document.getElementById('color-input')
const btnAdicionar = document.getElementById('add-color')
const listaCores = document.getElementById('color-list')

let cores = JSON.parse(localStorage.getItem('cores')) || [];

const removerCor = (index) =>{
    cores.splice(index, 1);
    localStorage.setItem('cores', JSON.stringify(cores))
    atualizarLista()
}

const atualizarLista = () =>{
    listaCores.innerHTML = '';
    cores.forEach((cor, index) => {
        const novaCor = document.createElement('li');
        novaCor.innerHTML = cor;

        const btnRemover = document.createElement('button');
        btnRemover.classList.add('remove');
        btnRemover.textContent = 'Remover';
        novaCor.appendChild(btnRemover);
        listaCores.appendChild(novaCor);

        btnRemover.addEventListener('click', () => removerCor(index));
    });
}

btnAdicionar.addEventListener('click', () => {
    const cor = input.value;
    if (cor){
        cores.push(cor);
        localStorage.setItem('cores', JSON.stringify(cores))
        input.value = ''
        atualizarLista();
    }
})

atualizarLista()