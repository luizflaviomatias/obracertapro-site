// Tema claro ou escuro. Carregado no <head> sem "module" de propósito: roda antes do primeiro desenho e evita o clarão branco.
(function () {
  const CHAVE = 'obracertapro-site:tema';
  const aparelhoEscuro = matchMedia('(prefers-color-scheme: dark)');

  function lerEscolha() {
    try {
      return localStorage.getItem(CHAVE);
    } catch {
      return null;
    }
  }

  function gravarEscolha(tema) {
    try {
      localStorage.setItem(CHAVE, tema);
    } catch {
      // Sem armazenamento (aba anônima, por exemplo): o tema vale só nesta visita.
    }
  }

  function aplicar(tema) {
    document.documentElement.dataset.tema = tema;
    document.querySelector('.tema')?.setAttribute('aria-pressed', String(tema === 'escuro'));
  }

  /** Quem nunca escolheu acompanha o aparelho. */
  const temaAtual = () => lerEscolha() ?? (aparelhoEscuro.matches ? 'escuro' : 'claro');

  aplicar(temaAtual());
  aparelhoEscuro.addEventListener('change', () => aplicar(temaAtual()));
  document.addEventListener('DOMContentLoaded', () => {
    aplicar(temaAtual());
    document.querySelector('.tema')?.addEventListener('click', () => {
      const novo = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
      gravarEscolha(novo);
      aplicar(novo);
    });
  });
})();
