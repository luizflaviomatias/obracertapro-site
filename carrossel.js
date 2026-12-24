// Setas e marcadores do carrossel. A rolagem é do navegador: dedo, trackpad e teclado funcionam mesmo sem este arquivo.
const carrossel = document.querySelector('.carrossel');
const lista = carrossel.querySelector('.carrossel__lista');
const marcadores = carrossel.querySelector('.carrossel__marcadores');
const [anterior, proxima] = carrossel.querySelectorAll('.carrossel__seta');
/** Diferença de arredondamento aceita entre a posição da rolagem e o fim da lista. */
const FOLGA_PX = 2;

const distanciaEntreTelas = () => lista.children[1].offsetLeft - lista.children[0].offsetLeft;
const telasPorPagina = () => {
  const espaco = parseFloat(getComputedStyle(lista).columnGap);
  return Math.max(1, Math.floor((lista.clientWidth + espaco + FOLGA_PX) / distanciaEntreTelas()));
};

function irParaPagina(pagina) {
  lista.scrollTo({ left: pagina * telasPorPagina() * distanciaEntreTelas() });
}

function paginaAtual() {
  const chegouAoFim = lista.scrollLeft >= lista.scrollWidth - lista.clientWidth - FOLGA_PX;
  return chegouAoFim ? marcadores.children.length - 1 : Math.round(lista.scrollLeft / (telasPorPagina() * distanciaEntreTelas()));
}

function marcarPagina() {
  const atual = paginaAtual();
  [...marcadores.children].forEach((marcador, pagina) => marcador.toggleAttribute('data-atual', pagina === atual));
  anterior.disabled = atual === 0;
  proxima.disabled = atual === marcadores.children.length - 1;
}

/** A quantidade de páginas muda com a largura da janela. */
function montarMarcadores() {
  const paginas = Math.ceil(lista.children.length / telasPorPagina());
  marcadores.replaceChildren(...Array.from({ length: paginas }, () => document.createElement('span')));
  marcarPagina();
}

anterior.addEventListener('click', () => irParaPagina(paginaAtual() - 1));
proxima.addEventListener('click', () => irParaPagina(paginaAtual() + 1));
lista.addEventListener('scroll', marcarPagina, { passive: true });
new ResizeObserver(montarMarcadores).observe(lista);
anterior.hidden = proxima.hidden = false;
