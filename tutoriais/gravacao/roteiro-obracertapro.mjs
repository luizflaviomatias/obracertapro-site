// Roteiro do tutorial do ObraCertaPRO: uma empreitada do orçamento ao dinheiro recebido (pt-BR).
// Usa o app servido em ENDERECO, com obra, cliente e valores inventados. O app abre nos dias grátis: não precisa de licença.
const ENDERECO = process.env.OBRACERTAPRO_URL ?? 'http://localhost:5192/app/';
/** Dia fixo: a gravação sai igual em qualquer data. */
const DIA_DA_GRAVACAO = new Date('2027-01-11T10:00:00-03:00');

export const NOME = 'obracertapro-tutorial';
export const TEMA = { fundo: '#1d4ed8', texto: '#ffffff', destaque: '#f59e0b' };
export const POSTER_NO_SEGUNDO = 1.2;
/** Como a narração deve ler o que a legenda escreve. */
export const PRONUNCIA = [['ObraCertaPRO', 'Obra Certa Pró'], ['BDI', 'B D I'], ['WhatsApp', 'Uótsap']];

const marca = (titulo) => `<img src="./icons/icone.svg" alt="" width="88" height="88"
  style="display:block;margin:0 auto 18px;border-radius:22px;box-shadow:0 0 0 2px rgb(255 255 255 / .45),0 6px 18px rgb(0 0 0 / .25)">${titulo}`;

/** Só o servidor local responde: nada de licença nem de atualização de verdade. */
async function abrirSemInternet(pagina) {
  const { origin } = new URL(ENDERECO);
  await pagina.route((endereco) => endereco.origin !== origin, (rota) => rota.abort());
  await pagina.clock.setFixedTime(DIA_DA_GRAVACAO);
  await pagina.goto(ENDERECO);
}

export async function roteiro(g) {
  const p = g.pagina;
  const barra = p.getByRole('navigation', { name: 'Navegação' });
  const janela = p.locator('dialog[open]').last();
  const campo = (nome) => janela.locator(`[name="${nome}"]`);
  const botao = (nome) => p.locator('main').getByRole('button', { name: nome, exact: true }).first();
  const aba = (nome) => p.locator('main nav').getByRole('link', { name: nome, exact: true });
  const noMenu = async (nome) => {
    await g.tocar(barra.getByRole('button', { name: 'Mais', exact: true }), { depois: 900 });
    await g.tocar(janela.getByRole('link', { name: nome }), { depois: 1200 });
  };
  const confirmar = () => g.tocar(janela.locator('button[type="submit"]'), { depois: 1000 });
  /** Preenche os campos da janela aberta, na ordem, e confirma. */
  const preencherEConfirmar = async (valores) => {
    for (const [nome, valor] of valores) await g.digitar(campo(nome), valor, { depois: 200 });
    await confirmar();
  };
  const adicionarItem = async (descricao, quantidade, unidade, custo) => {
    await g.tocar(botao('Adicionar item'), { depois: 600 });
    await g.digitar(campo('descricao'), descricao, { depois: 150 });
    await g.digitar(campo('quantidade'), quantidade, { depois: 150 });
    await g.escolher(campo('unidade'), unidade, { depois: 300 });
    await g.digitar(campo('custo'), custo, { depois: 200 });
    await confirmar();
  };

  await abrirSemInternet(p);
  await botao('Nova empreitada').waitFor();
  await g.comecar();

  await g.cartela({ titulo: marca('ObraCertaPRO'), texto: 'Orce, acompanhe e feche com lucro real', ms: 1000,
    fala: 'Olá! Este é o ObraCertaPRO, o app para orçar a obra e saber quanto sobrou de verdade.' });

  g.capitulo('Comece a empreitada');
  await g.legenda('Instalou, abriu, usou. São 15 dias grátis, sem cartão e sem cadastro.');
  await g.pausa(1800);
  await g.legenda('Toque no botão de mais e dê um nome para a obra.');
  await g.tocar(barra.getByRole('button', { name: 'Nova empreitada' }), { depois: 700 });
  await g.digitar(campo('nome'), 'Reforma da cozinha', { depois: 400 });
  await g.legenda('Cadastre o cliente com endereço e WhatsApp. No orçamento ele é opcional.');
  await g.tocar(janela.getByRole('button', { name: 'Cadastrar cliente' }), { depois: 700 });
  await preencherEConfirmar([['nome', 'Ana Souza'], ['endereco', 'Rua das Flores, 120'], ['telefone', '11 90000-0101']]);
  await g.legenda('Diga por quantos dias o orçamento vale, e o app calcula a data.');
  await g.digitar(campo('validade'), '10', { depois: 1200 });
  await confirmar();

  g.capitulo('Monte o orçamento');
  await g.legenda('Divida a obra em etapas. Em cada uma, liste o material e a mão de obra.');
  await g.tocar(botao('Nova etapa'), { depois: 600 });
  await preencherEConfirmar([['nome', 'Piso e revestimento']]);
  await adicionarItem('Porcelanato', '30', 'm2', '90,00');
  await adicionarItem('Azulejista', '5', 'dia', '280,00');
  await g.legenda('Com o BDI, o preço para o cliente sai na hora. E o app mostra a margem de verdade.');
  await g.mostrar(p.getByText('Margem sobre o preço', { exact: false }).first());
  await g.pausa(2500);

  g.capitulo('Mande a proposta');
  await g.legenda('A proposta fica pronta sozinha, sem mostrar o seu custo.');
  await g.tocar(p.getByRole('link', { name: 'Ver proposta' }), { depois: 2200 });
  await g.legenda('Salve em PDF ou envie o resumo pelo WhatsApp.');
  await g.mostrar(p.getByRole('link', { name: 'Enviar resumo no WhatsApp' }));
  await g.pausa(1800);
  await p.goBack();

  g.capitulo('Feche a obra');
  await g.legenda('O cliente aprovou? O preço fica travado, e a obra pode começar.');
  await g.tocar(botao('Cliente aprovou'), { depois: 1500 });
  await confirmar();
  await g.tocar(botao('Iniciar obra'), { depois: 1000 });

  g.capitulo('Lance os gastos');
  await g.legenda('Comprou material ou pagou uma diária? Lance o gasto na etapa certa.');
  await g.tocar(aba('Gastos'), { depois: 700 });
  await g.tocar(botao('Lançar gasto'), { depois: 600 });
  await preencherEConfirmar([['valor', '3.400,00'], ['descricao', 'Porcelanato e argamassa']]);
  await g.legenda('Quando a etapa passa de 80% do previsto, o app avisa, antes de estourar.');
  await g.tocar(aba('Resumo'), { depois: 1500 });
  await g.mostrar(p.getByRole('region', { name: 'Pede atenção' }));
  await g.pausa(1800);

  g.capitulo('Registre o serviço extra');
  await g.legenda('O cliente pediu algo a mais? Registre como aditivo e peça a aprovação pelo WhatsApp.');
  await g.tocar(aba('Aditivos'), { depois: 700 });
  await g.tocar(botao('Novo aditivo'), { depois: 600 });
  await preencherEConfirmar([['descricao', 'Trocar o piso da varanda'], ['valor', '1.460,00'], ['custo', '900,00']]);
  await g.legenda('Ele só entra no contrato depois do sim do cliente.');
  await g.tocar(botao('Aprovado'), { depois: 1400 });

  g.capitulo('Receba em dia');
  await g.legenda('Em Recebimentos, combine cada pagamento do cliente, com valor e data.');
  await g.tocar(aba('Recebimentos'), { depois: 700 });
  await g.tocar(botao('Novo recebimento'), { depois: 600 });
  await preencherEConfirmar([['descricao', 'Entrada'], ['valor', '2.500,00']]);
  await g.tocar(botao('Novo recebimento'), { depois: 600 });
  await g.digitar(campo('descricao'), 'Entrega da obra', { depois: 200 });
  await g.preencher(campo('vencimento'), '2027-01-29', { depois: 500 });
  await confirmar();
  await g.legenda('O dinheiro entrou? Toque em Recebi.');
  await g.tocar(botao('Recebi'), { depois: 1400 });
  await g.legenda('O Financeiro junta todas as obras: quanto falta receber e quanto já entrou.');
  await g.tocar(barra.getByRole('link', { name: 'Financeiro' }), { depois: 3000 });

  g.capitulo('Esconda os valores');
  await g.legenda('Tem gente perto? Toque no olho e os valores somem. Toque de novo para mostrar.');
  await g.tocar(p.getByRole('button', { name: 'Ocultar valores' }), { depois: 1700 });
  await g.tocar(p.getByRole('button', { name: 'Mostrar valores' }), { depois: 900 });

  g.capitulo('Guarde um backup');
  await g.legenda('Os dados ficam só no seu aparelho. Em Mais, Configurações, salve um backup de vez em quando.');
  await noMenu(/Configurações/);
  await g.mostrar(botao('Salvar backup'));
  await g.pausa(2200);
  await g.semLegenda();

  g.capitulo('Pronto!');
  await g.cartela({
    titulo: marca('Pronto!'),
    texto: 'Experimente 15 dias grátis.<br><br>luizflaviomatias.github.io/<br>obracertapro-site',
    fala: 'Pronto! O app funciona até sem internet, no Android e no navegador. Experimente por 15 dias, grátis.',
    ms: 1500,
  });
}
