// Troca de idioma sem recarregar, adaptada do site do KimePro.
//   data-i18n="chave"                       troca o conteúdo do elemento
//   data-i18n-attr="attr:chave;attr:chave"  troca atributos (href, src, alt, aria-label...)
// O português do HTML é guardado ao carregar; os outros idiomas precisam de dicionário.
import { TEXTOS } from './textos.js?v=10';

const PORTUGUES = 'pt-BR';
const IDIOMAS = [PORTUGUES, ...Object.keys(TEXTOS)];
const CHAVE_DA_PREFERENCIA = 'obracertapro-site:idioma';

const textos = [...document.querySelectorAll('[data-i18n]')].map((elemento) => ({
  chave: elemento.dataset.i18n,
  portugues: elemento.innerHTML,
  aplicar: (texto) => {
    elemento.innerHTML = texto;
  },
}));
const atributos = [...document.querySelectorAll('[data-i18n-attr]')].flatMap((elemento) =>
  elemento.dataset.i18nAttr.split(';').map((par) => {
    const [atributo, chave] = par.split(':');
    return { chave, portugues: elemento.getAttribute(atributo), aplicar: (texto) => elemento.setAttribute(atributo, texto) };
  }),
);

/** `?lang=es` no endereço (para compartilhar), a escolha salva, o idioma do navegador ou português. */
function idiomaInicial() {
  const pedidos = [new URLSearchParams(location.search).get('lang'), lerPreferencia(), ...navigator.languages];
  for (const pedido of pedidos) {
    const [lingua, regiao] = pedido?.toLowerCase().split('-') ?? [];
    // Angola, Moçambique e os demais escrevem como em Portugal; "pt" sozinho é o do Brasil.
    if (lingua === 'pt') return regiao === undefined || regiao === 'br' ? PORTUGUES : 'pt-PT';
    const achado = IDIOMAS.find((idioma) => idioma.split('-')[0] === lingua);
    if (achado) return achado;
  }
  return PORTUGUES;
}

function lerPreferencia() {
  try {
    return localStorage.getItem(CHAVE_DA_PREFERENCIA);
  } catch {
    return null;
  }
}

function gravarPreferencia(idioma) {
  try {
    localStorage.setItem(CHAVE_DA_PREFERENCIA, idioma);
  } catch {
    // Sem armazenamento (aba anônima, por exemplo): o idioma vale só nesta visita.
  }
}

function aplicarIdioma(idioma) {
  document.documentElement.lang = idioma;
  for (const { chave, portugues, aplicar } of [...textos, ...atributos]) {
    const traducao = idioma === PORTUGUES ? portugues : TEXTOS[idioma][chave];
    if (traducao === undefined) console.warn(`Sem tradução para "${chave}" em ${idioma}`);
    aplicar(traducao ?? portugues);
  }
}

// A bandeira atual abre a lista de bandeiras. Fecha ao escolher, ao tocar fora ou com Esc.
const seletor = document.querySelector('.idioma');
const botao = seletor.querySelector('.idioma__atual');
const lista = seletor.querySelector('.idioma__lista');

function abrirLista(aberta) {
  lista.hidden = !aberta;
  botao.setAttribute('aria-expanded', String(aberta));
}

function marcarBandeira(idioma) {
  for (const opcao of lista.querySelectorAll('[data-idioma]')) {
    const atual = opcao.dataset.idioma === idioma;
    opcao.toggleAttribute('aria-current', atual);
    if (!atual) continue;
    botao.querySelector('img').src = opcao.querySelector('img').src;
    botao.setAttribute('aria-label', `${TEXTOS[idioma]?.['comum.idioma'] ?? 'Idioma'}: ${opcao.title}`);
  }
}

botao.addEventListener('click', () => abrirLista(lista.hidden));
lista.addEventListener('click', (evento) => {
  const idioma = evento.target.closest('[data-idioma]')?.dataset.idioma;
  if (!idioma) return;
  gravarPreferencia(idioma);
  aplicarIdioma(idioma);
  marcarBandeira(idioma);
  abrirLista(false);
  botao.focus();
});
document.addEventListener('pointerdown', (evento) => {
  if (!seletor.contains(evento.target)) abrirLista(false);
});
document.addEventListener('keydown', (evento) => {
  if (evento.key !== 'Escape' || lista.hidden) return;
  abrirLista(false);
  botao.focus();
});

const inicial = idiomaInicial();
if (inicial !== PORTUGUES) aplicarIdioma(inicial);
marcarBandeira(inicial);
