let nome = prompt("Digite o seu nome:");
localStorage.setItem("nome", nome);
const nomeSalvo = localStorage.getItem("nome")
console.log(`Nome armazenado no LocalStorage: ${nome}`);

const textoNome = document.querySelector('p');
textoNome.innerHTML = nomeSalvo;

// Armazenando dados

const usuario = {
    nome: 'Matheus',
    idade: 16
}

localStorage.setItem('usuario', JSON.stringify(usuario));
const usuarioSalvo = JSON.parse(localStorage.getItem('usuario'));
console.log(usuarioSalvo)

const textoUsuario = document.getElementById('usuario');
textoUsuario.innerHTML = `Nome Usuário ${usuario.nome}  | Idade Usuário ${usuario.idade}`

//Remove um item do localStorage
localStorage.removeItem('usuario');

//exclui todos os itens de localStorage
localStorage.clear();