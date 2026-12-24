// Preenche Planos e Visite com o dados.json, que os gestores editam no painel.
// O que estiver vazio continua oculto; se o arquivo falhar, o resto do site segue normal.
function texto(valor) {
  return typeof valor === 'string' || typeof valor === 'number' ? String(valor).trim() : '';
}

function lista(valor) {
  return Array.isArray(valor) ? valor.filter(Boolean) : [];
}

function linkSeguro(valor) {
  return /^https:\/\/\S+$/i.test(texto(valor)) ? texto(valor) : '';
}

function criar(tag, conteudo, classe) {
  const elemento = document.createElement(tag);
  if (conteudo) elemento.textContent = conteudo;
  if (classe) elemento.className = classe;
  return elemento;
}

function mostrarSecao(id, ilustrativo) {
  const secao = document.getElementById(id);
  secao.hidden = false;
  secao.querySelector('.exemplo').hidden = !ilustrativo;
  document.querySelector(`.topo nav a[href="#${id}"]`).hidden = false;
}

function mostrarPlanos(dados) {
  const planos = lista(dados.planos).filter(plano => texto(plano.nome) && texto(plano.preco));
  if (!planos.length) return;

  const grade = document.querySelector('.planos');
  planos.forEach(plano => {
    const cartao = criar('article');
    cartao.append(criar('h3', texto(plano.nome)), criar('p', texto(plano.preco), 'preco'));
    if (texto(plano.periodo)) cartao.append(criar('p', texto(plano.periodo), 'periodo'));

    const itens = lista(plano.itens).map(texto).filter(Boolean);
    if (itens.length) {
      const ul = criar('ul');
      ul.append(...itens.map(item => criar('li', item)));
      cartao.append(ul);
    }

    const link = criar('a', 'Quero este plano', 'botao');
    link.hidden = true;
    link.target = '_blank';
    link.rel = 'noopener';
    link.dataset.whatsapp = `Olá, vim através do site e tenho interesse no plano ${texto(plano.nome)} da Alfa Gym`;
    cartao.append(link);
    grade.append(cartao);
  });

  ativarWhatsapp(grade);
  mostrarSecao('planos', dados.ilustrativo);
}

function mostrarVisite(dados) {
  const endereco = dados.endereco || {};
  const linhas = [endereco.rua, endereco.bairro, endereco.cidade].map(texto).filter(Boolean);
  const horarios = lista(dados.horarios).filter(item => texto(item.dias) && texto(item.horas));
  const redes = lista(dados.redes).filter(item => texto(item.nome) && linkSeguro(item.link));

  if (linhas.length) {
    const bloco = document.getElementById('endereco');
    bloco.querySelector('address').append(...linhas.map(linha => criar('span', linha)));
    if (linkSeguro(endereco.mapa)) {
      const mapa = bloco.querySelector('a');
      mapa.href = linkSeguro(endereco.mapa);
      mapa.hidden = false;
    }
    bloco.hidden = false;
  }

  if (horarios.length) {
    const bloco = document.getElementById('horarios');
    bloco.querySelector('dl').append(...horarios.map(item => {
      const linha = criar('div');
      linha.append(criar('dt', texto(item.dias)), criar('dd', texto(item.horas)));
      return linha;
    }));
    bloco.hidden = false;
  }

  if (redes.length) {
    const bloco = document.getElementById('redes');
    bloco.querySelector('ul').append(...redes.map(item => {
      const link = criar('a', texto(item.nome));
      link.href = linkSeguro(item.link);
      link.target = '_blank';
      link.rel = 'noopener';
      const li = criar('li');
      li.append(link);
      return li;
    }));
    bloco.hidden = false;
  }

  if (linhas.length || horarios.length || redes.length) mostrarSecao('visite', dados.ilustrativo);
}

fetch('dados.json', { cache: 'no-cache' })
  .then(resposta => {
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    return resposta.json();
  })
  .then(dados => {
    mostrarPlanos(dados);
    mostrarVisite(dados);
  })
  .catch(erro => console.error('Falha ao carregar dados.json:', erro));
