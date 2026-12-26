// DEMONSTRAÇÃO: troque preços (MT) e quantidades pelos valores reais antes de publicar
const produtos = [
  ['Peixe pedra','peixe-pedra',250,'kg',12,'Peixe variado, para a família.'],
  ['Peixe grande','peixe-grande',850,'unidade',5,'Peixe inteiro para festas e revenda.'],
  ['Carnes e frango','carne',320,'kg',9,'Conservados em arca.'],
  ['Iogurtes','iogurte',45,'unidade',30,'Em garrafa e em copo.'],
  ['Leite em pacote','leite',35,'pacote',40,'Pacotes individuais.'],
  ['Refrescos e sumos','sumos',420,'embalagem',15,'Para casa ou revenda.'],
  ['Mercearia','mercearia',100,'a partir de',20,'Produtos do dia a dia.'],
  ['Óleo alimentar','oleo',180,'litro',18,'Óleo para cozinhar.'],
  ['Arroz','https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Thai_jasmine_rice_uncooked.jpg/960px-Thai_jasmine_rice_uncooked.jpg',350,'5 kg',14,'Saco de arroz para a família.'],
  ['Açúcar','https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Bowl_of_white_sugar.jpg/960px-Bowl_of_white_sugar.jpg',95,'kg',25,'Açúcar para casa.'],
  ['Farinha de milho','https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Maize_flour.jpg/500px-Maize_flour.jpg',300,'5 kg',10,'Para a xima de cada dia.'],
  ['Sabão','https://upload.wikimedia.org/wikipedia/commons/8/89/Savons_en_train_de_s%C3%A9cher_par_David_Damour.jpg',60,'barra',35,'Para roupa e limpeza.']
];
const $ = id => document.getElementById(id);
const zap = texto => 'https://wa.me/258847788298?text=' + encodeURIComponent(texto);
const foto = (nome, f) => f
  ? `<figure class="image is-4by3"><img src="${f.startsWith('https:') ? f : `img/${f}.jpg`}" alt="${nome}" loading="lazy" style="object-fit:cover"></figure>`
  : `<figure class="image is-4by3"><div class="has-ratio has-background-success-light is-flex is-align-items-center is-justify-content-center has-text-weight-bold">${nome}</div></figure>`;

let atual = null, posicao = 0, ofertaVista = false;

produtos.forEach(p => {
  const [nome, f, preco, un] = p;
  const col = document.createElement('div');
  col.className = 'column is-6-mobile is-6-tablet is-4-desktop is-flex';
  col.innerHTML = `<article class="card is-flex is-flex-direction-column is-flex-grow-1 is-clickable" tabindex="0" role="button">
    <div class="card-image">${foto(nome, f)}</div>
    <div class="card-content p-3 is-flex-grow-1"><h3 class="title is-6 mb-2 is-size-3-tablet-only">${nome}</h3>
    <p class="has-text-weight-bold has-text-success is-size-4-tablet-only">${preco} MT / ${un}</p></div>
    <footer class="card-footer"><span class="card-footer-item has-background-warning has-text-black has-text-weight-bold is-size-4-tablet-only"><span class="icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2 12h11l3-8H6M9 20h.01M17 20h.01"/></svg></span><span class="ml-1">Comprar</span></span></footer></article>`;
  const cartao = col.firstElementChild;
  cartao.onclick = () => abrir(p);
  cartao.onkeydown = e => { if (e.key === 'Enter') abrir(p); };
  $('lista').appendChild(col);
});

function mostrar(detalhe) {
  $('voltar').classList.toggle('is-hidden', !detalhe);
  $('detalhe').classList.toggle('is-hidden', !detalhe);
  ['pagina', 'inicio', 'contactos'].forEach(id => $(id).classList.toggle('is-hidden', detalhe));
}

function abrir(p) {
  const [nome, f, preco, un, stock, info] = p;
  atual = p; posicao = scrollY; ofertaVista = false;
  $('dFoto').innerHTML = foto(nome, f);
  $('dNome').textContent = nome;
  $('dPreco').textContent = `${preco} MT / ${un}`;
  $('dInfo').textContent = info + ' Encomende pelo WhatsApp e levante na loja, em Monapo Vila.';
  $('dStock').textContent = `Restam ${stock} (exemplo)`;
  $('dComprar').href = zap(`Olá J&B! Quero comprar: ${nome} (${preco} MT / ${un}).`);
  mostrar(true);
  scrollTo(0, 0);
  history.pushState({ produto: true }, '');
  $('detalhe').animate?.([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' });
}

function fechar() {
  $('oferta').classList.remove('is-active');
  mostrar(false);
  scrollTo(0, posicao);
  atual = null;
}

// Primeira tentativa de sair (botão Voltar do site ou do telefone): oferece reserva
addEventListener('popstate', () => {
  if (!atual) return;
  if (ofertaVista) return fechar();
  ofertaVista = true;
  const [nome, , preco, un, stock] = atual;
  $('oTexto').textContent = `Ficamos com ${stock} de ${nome} (exemplo). Podemos guardar para si.`;
  $('oComprar').href = zap(`Olá J&B! Guardem para mim e quero comprar: ${nome} (${preco} MT / ${un}).`);
  $('oferta').classList.add('is-active');
  history.pushState({ produto: true }, '');
});
$('voltar').onclick = () => history.back();
$('oSair').onclick = () => history.back();
document.querySelector('#oferta .modal-background').onclick = () => history.back();
document.querySelectorAll('.navbar a').forEach(a => a.addEventListener('click', () => { if (atual) fechar(); }));

// A vaga desaparece depois de 30/12/2026
if (new Date() > new Date('2026-12-30T23:59:59+02:00')) {
  document.getElementById('vaga').remove();
  document.querySelectorAll('a[href="#vaga"]').forEach(a => a.remove());
}
document.getElementById('ano').textContent = new Date().getFullYear();

// Entrada suave das secções (só JavaScript, sem CSS)
if ('IntersectionObserver' in window && document.body.animate &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const entrada = new IntersectionObserver(itens => itens.forEach(i => {
    if (!i.isIntersecting) return;
    i.target.animate(
      [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
      { duration: 500, easing: 'ease-out' });
    entrada.unobserve(i.target);
  }), { threshold: 0.1 });
  document.querySelectorAll('#inicio, .card, #loja img, .notification').forEach(e => entrada.observe(e));
}

// Deslizar suave ao tocar nos links internos
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const alvo = document.querySelector(a.hash);
  if (!alvo) return;
  e.preventDefault();
  alvo.scrollIntoView({ behavior: 'smooth' });
}));
