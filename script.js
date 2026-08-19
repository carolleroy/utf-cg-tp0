const botao = document.getElementById('abelhinha');
const titulo = document.querySelector('header');

function posicionarAoLadoDoNome() {
  const rect = titulo.getBoundingClientRect();
  botao.style.left = `${rect.right + 12}px`;
  botao.style.top = `${rect.top + (rect.height / 2) - 30}px`;
}

// Posiciona ao carregar e se redimensionar a janela
window.addEventListener('load', posicionarAoLadoDoNome);
posicionarAoLadoDoNome();

// clique para voar aleatoriamente
botao.addEventListener('click', function() {
  botao.dataset.voou = "true"; // marca que já começou a voar

  const margem = 20;
  const tamanhoAbelha = 60;

  const larguraMaxima = Math.max(margem, window.innerWidth - tamanhoAbelha - margem);
  const alturaMaxima = Math.max(margem, window.innerHeight - tamanhoAbelha - margem);

  const novoX = Math.floor(Math.random() * (larguraMaxima - margem)) + margem;
  const novoY = Math.floor(Math.random() * (alturaMaxima - margem)) + margem;

  botao.style.left = `${novoX}px`;
  botao.style.top = `${novoY}px`;

  botao.classList.add('brilhando');
});