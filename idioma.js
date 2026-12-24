// Troca de idioma sem recarregar, adaptada do site do KimePro.
//   data-i18n="chave"                       troca o conteúdo do elemento
//   data-i18n-attr="attr:chave;attr:chave"  troca atributos (href, src, alt, aria-label...)
// O português do HTML é guardado ao carregar; só espanhol e inglês precisam de dicionário.
import { TEXTOS } from './textos.js';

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
    const lingua = pedido?.toLowerCase().split('-')[0];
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

const seletor = document.getElementById('idioma');
seletor.value = idiomaInicial();
if (seletor.value !== PORTUGUES) aplicarIdioma(seletor.value);
seletor.addEventListener('change', () => {
  gravarPreferencia(seletor.value);
  aplicarIdioma(seletor.value);
});
