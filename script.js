/**
 * O CAMINHO DA MERENDA — script.js
 * Toda a lógica do SPA: dados, manipulação do DOM, interatividade.
 * Sem frameworks. Vanilla JS puro.
 */

'use strict';

/* ============================================================
   1. BASE DE DADOS — OBJETOS E ARRAYS
   Todos os dados do projeto ficam aqui, centralizados.
   Para alterar conteúdo, edite apenas este bloco.
   ============================================================ */

/**
 * Array de etapas da jornada do feijão.
 * Cada objeto representa um "nó" no mapa interativo.
 */
const etapasJornada = [
  {
    id: 'fazenda',
    rotulo: 'Fazenda',
    icone: '🌾',
    titulo: 'Fazenda Boa Terra',
    numero: '01',
    tag: 'Produtor Local',
    descricao:
      'No noroeste do Paraná, a família Bonfim cultiva feijão carioca há três gerações. ' +
      'Com 48 hectares certificados, produzem 120 toneladas por safra, ' +
      'entregando diretamente à cooperativa sem intermediários.',
    praticas: [
      'Plantio direto — solo coberto o ano todo, sem revolvimento',
      'Adubação verde com crotalária e braquiária',
      'Coleta de água da chuva para irrigação suplementar',
      'Certificação Orgânica em transição (2° ano)',
    ],
    produtor: {
      nome: 'Família Bonfim',
      local: 'Floraí, Paraná',
      area: '48 ha certificados',
      producao: '120 t / safra',
    },
    /*
      SUBSTITUA pela imagem real:
      imagem: 'assets/img/etapa-fazenda.jpg',
      imagemAlt: 'Vista aérea da Fazenda Boa Terra ao amanhecer'
    */
    imagem: null,
    imagemAlt: 'Foto: Fazenda Boa Terra',
    imagemPlaceholder: '🌄',
    imagemCaminho: 'assets/img/etapa-fazenda.jpg',
  },
  {
    id: 'colheita',
    rotulo: 'Colheita',
    icone: '🚜',
    titulo: 'Colheita Consciente',
    numero: '02',
    tag: 'Manejo Sustentável',
    descricao:
      'A colheita mecanizada ocorre no ponto ideal de maturação, ' +
      'reduzindo perdas a menos de 2% — metade da média nacional. ' +
      'Resíduos da palha retornam ao solo como matéria orgânica.',
    praticas: [
      'Colheitadeira com GPS e taxa variável de corte',
      'Monitoramento de umidade em tempo real (app agrícola)',
      'Palha reincorporada: +8 t CO₂eq/ha sequestrado',
      'Jornada diurna: preserva fauna noturna do entorno',
    ],
    produtor: {
      nome: 'Cooperativa COOCAM',
      local: 'Maringá, Paraná',
      area: '12 agricultores associados',
      producao: 'Coleta em 72h após maturação',
    },
    imagem: null,
    imagemAlt: 'Colheitadeira em ação no campo de feijão',
    imagemPlaceholder: '🚜',
    imagemCaminho: 'assets/img/etapa-colheita.jpg',
  },
  {
    id: 'cooperativa',
    rotulo: 'Cooperativa',
    icone: '🏭',
    titulo: 'Cooperativa COOCAM',
    numero: '03',
    tag: 'Processamento',
    descricao:
      'Na cooperativa, o feijão é limpo, classificado e embalado em sacos de ' +
      '1 kg biodegradáveis. O processo usa 40% menos água que o método convencional ' +
      'graças ao sistema de reuso em circuito fechado.',
    praticas: [
      'Triagem óptica: elimina 99,8% de impurezas sem uso de químicos',
      'Embalagem em polietileno biodegradável certificado',
      'Energia solar: 100% da planta abastecida por painéis fotovoltaicos',
      'Rastreabilidade por QR Code em cada embalagem',
    ],
    produtor: {
      nome: 'COOCAM — Cooperativa',
      local: 'Maringá, Paraná',
      area: '3.200 m² de planta',
      producao: 'Capacidade: 500 t/mês',
    },
    imagem: null,
    imagemAlt: 'Interior da cooperativa com esteiras de classificação',
    imagemPlaceholder: '🏭',
    imagemCaminho: 'assets/img/etapa-cooperativa.jpg',
  },
  {
    id: 'logistica',
    rotulo: 'Logística',
    icone: '🚛',
    titulo: 'Entrega Verde',
    numero: '04',
    tag: 'Transporte',
    descricao:
      'Caminhões refrigerados com rotas otimizadas por IA percorrem ' +
      '120 km até os armazéns municipais. A frota usa biodiesel B20, ' +
      'emitindo 20% menos CO₂ que o diesel convencional.',
    praticas: [
      'Roteirização por IA: -30% de quilômetros rodados',
      'Biodiesel B20 (20% de óleo de soja reciclado)',
      'Entrega consolidada com outros 8 itens da merenda',
      'Rastreamento em tempo real via app da prefeitura',
    ],
    produtor: {
      nome: 'TransVerde Logística',
      local: 'Maringá → Ibiporã, PR',
      area: '120 km por entrega',
      producao: 'Frota: 6 caminhões B20',
    },
    imagem: null,
    imagemAlt: 'Caminhão de entrega saindo da cooperativa',
    imagemPlaceholder: '🚛',
    imagemCaminho: 'assets/img/etapa-logistica.jpg',
  },
  {
    id: 'cozinha',
    rotulo: 'Cozinha',
    icone: '👩‍🍳',
    titulo: 'Cozinha da Escola',
    numero: '05',
    tag: 'Preparo',
    descricao:
      'Merendeiras treinadas pelo SESC preparam o feijão com temperos cultivados ' +
      'na horta escolar. A receita é aprovada por nutricionistas e segue a ' +
      'resolução do PNAE para cada faixa etária.',
    praticas: [
      'Horta escolar fornece 30% dos temperos (cebolinha, coentro, louro)',
      'Cocção eficiente: panelas de pressão com timer automático',
      'Cardápio semanal com nutricionista vinculada ao município',
      'Resíduos orgânicos viram composto para a horta',
    ],
    produtor: {
      nome: 'Equipe de Nutrição Municipal',
      local: 'Escolas Municipais',
      area: '48 unidades atendidas',
      producao: '4.800 refeições/dia',
    },
    imagem: null,
    imagemAlt: 'Merendeira preparando feijão na cozinha escolar',
    imagemPlaceholder: '👩‍🍳',
    imagemCaminho: 'assets/img/etapa-cozinha.jpg',
  },
  {
    id: 'prato',
    rotulo: 'Prato',
    icone: '🍽️',
    titulo: 'No Prato da Criança',
    numero: '06',
    tag: 'Destino Final',
    descricao:
      'O feijão chega quente, nutritivo e com história. ' +
      'Cada criança recebe não só uma refeição, mas conexão com ' +
      'o campo, o meio ambiente e a cultura alimentar do Paraná.',
    praticas: [
      'Porção adequada por faixa etária (PNAE)',
      'Rótulo educativo: "Este feijão veio da Fazenda Boa Terra"',
      'Projeto Semeando Saberes: visitas à fazenda',
      'Desvio do desperdício: aproveitamento integral dos grãos',
    ],
    produtor: {
      nome: 'Estudantes da Rede Municipal',
      local: 'Ibiporã, Paraná',
      area: '4.800 estudantes',
      producao: '192.000 refeições/ano',
    },
    imagem: null,
    imagemAlt: 'Criança recebendo prato de feijão na escola',
    imagemPlaceholder: '🍽️',
    imagemCaminho: 'assets/img/etapa-prato.jpg',
  },
];

/**
 * Array de métricas de impacto exibidas na seção "Dados".
 * O campo "valor" é o número final animado pelo contador.
 */
const metricas = [
  { icone: '🏫', valor: 4800,  sufixo: '',    label: 'estudantes alimentados por dia' },
  { icone: '🌍', valor: 38,    sufixo: '%',   label: 'menos CO₂ vs. cadeia convencional' },
  { icone: '💧', valor: 40,    sufixo: '%',   label: 'menos água no processamento' },
  { icone: '💰', valor: 100,   sufixo: '%',   label: 'dos fornecedores são locais (< 150 km)' },
  { icone: '🌱', valor: 12,    sufixo: '',    label: 'agricultores familiares envolvidos' },
  { icone: '♻️', valor: 0,     sufixo: '%',   label: 'de resíduo orgânico aterrado' },
];


/* ============================================================
   2. REFERÊNCIAS AO DOM
   Centralizamos as queries para evitar buscas repetidas.
   ============================================================ */

const els = {
  header:          document.getElementById('site-header'),
  hamburger:       document.getElementById('hamburger'),
  navLinks:        document.getElementById('nav-links'),
  trilhaNos:       document.getElementById('trilha-nos'),
  trilhaProgresso: document.getElementById('trilha-progresso'),
  painelDetalhe:   document.getElementById('painel-detalhe'),
  metricasGrid:    document.getElementById('metricas-grid'),
  footerAno:       document.getElementById('footer-ano'),
};


/* ============================================================
   3. INICIALIZAÇÃO
   Ponto de entrada: chamada após o DOM estar pronto.
   ============================================================ */

/** Inicializa todos os módulos do SPA */
function init() {
  preencherAnoCopyright();
  renderizarTrilha();
  renderizarMetricas();
  configurarHeader();
  configurarHamburger();
  configurarNavAtivo();
  configurarReveal();
}

// Aguarda o DOM antes de inicializar
document.addEventListener('DOMContentLoaded', init);


/* ============================================================
   4. UTILIDADES
   ============================================================ */

/**
 * Escapa caracteres HTML para evitar XSS ao injetar strings no DOM.
 * @param {string} str - String bruta
 * @returns {string} String segura
 */
function escaparHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/** Preenche o ano atual no rodapé */
function preencherAnoCopyright() {
  if (els.footerAno) {
    els.footerAno.textContent = new Date().getFullYear();
  }
}


/* ============================================================
   5. RENDERIZAÇÃO DA TRILHA (MAPA DE JORNADA)
   Constrói dinamicamente os nós e vincula os eventos de clique.
   ============================================================ */

/** Gera e injeta os nós da trilha no DOM */
function renderizarTrilha() {
  if (!els.trilhaNos) return;

  // Gera HTML para cada etapa do array
  const html = etapasJornada.map((etapa, indice) => `
    <div
      class="trilha-no revelar"
      role="listitem"
      tabindex="0"
      data-id="${escaparHTML(etapa.id)}"
      data-indice="${indice}"
      aria-label="Etapa ${indice + 1}: ${escaparHTML(etapa.titulo)}"
    >
      <div class="no-circulo">
        <span aria-hidden="true">${etapa.icone}</span>
        <span class="no-numero" aria-hidden="true">${indice + 1}</span>
      </div>
      <span class="no-rotulo">${escaparHTML(etapa.rotulo)}</span>
    </div>
  `).join('');

  els.trilhaNos.innerHTML = html;

  // Vincula eventos de clique e teclado a cada nó recém-criado
  els.trilhaNos.querySelectorAll('.trilha-no').forEach(no => {
    no.addEventListener('click',   () => selecionarEtapa(no));
    no.addEventListener('keydown', (e) => {
      // Acessibilidade: ativa com Enter ou Espaço
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selecionarEtapa(no);
      }
    });
  });
}

/**
 * Seleciona uma etapa da trilha, atualiza o progresso e exibe o painel.
 * @param {HTMLElement} noClicado - O elemento .trilha-no clicado
 */
function selecionarEtapa(noClicado) {
  const id = noClicado.dataset.id;
  const indice = parseInt(noClicado.dataset.indice, 10);

  // Encontra o objeto de dados correspondente
  const etapa = etapasJornada.find(e => e.id === id);
  if (!etapa) return;

  // Remove estado ativo de todos os nós
  els.trilhaNos.querySelectorAll('.trilha-no').forEach(no => {
    no.classList.remove('ativo');
    no.setAttribute('aria-pressed', 'false');
  });

  // Marca os nós anteriores como "visitados"
  els.trilhaNos.querySelectorAll('.trilha-no').forEach(no => {
    if (parseInt(no.dataset.indice, 10) < indice) {
      no.classList.add('visitado');
    }
  });

  // Ativa o nó clicado
  noClicado.classList.add('ativo', 'visitado');
  noClicado.setAttribute('aria-pressed', 'true');

  // Atualiza a barra de progresso
  atualizarProgresso(indice);

  // Renderiza o painel de detalhes com os dados da etapa
  renderizarPainel(etapa);
}

/**
 * Atualiza a largura da barra de progresso da trilha.
 * @param {number} indice - Índice (0-based) do nó ativo
 */
function atualizarProgresso(indice) {
  if (!els.trilhaProgresso) return;
  const total = etapasJornada.length - 1;
  const porcentagem = (indice / total) * 100;
  els.trilhaProgresso.style.width = `${porcentagem}%`;
}


/* ============================================================
   6. RENDERIZAÇÃO DO PAINEL DE DETALHES
   Manipulação intensa do DOM: injeta todo o conteúdo dinâmico.
   ============================================================ */

/**
 * Renderiza o painel lateral com os dados completos da etapa selecionada.
 * @param {Object} etapa - Objeto de dados da etapa
 */
function renderizarPainel(etapa) {
  if (!els.painelDetalhe) return;

  // Monta o bloco de imagem (real ou placeholder)
  const blocoImagem = etapa.imagem
    ? `
      <img
        src="${escaparHTML(etapa.imagem)}"
        alt="${escaparHTML(etapa.imagemAlt)}"
        loading="lazy"
      />
    `
    : `
      <div class="painel-img-placeholder" aria-label="${escaparHTML(etapa.imagemAlt)}">
        <span class="emoji-grande" aria-hidden="true">${etapa.imagemPlaceholder}</span>
        <p>Substitua por:</p>
        <code>${escaparHTML(etapa.imagemCaminho)}</code>
      </div>
    `;

  // Monta os itens da lista de práticas
  const listaPraticas = etapa.praticas
    .map(p => `
      <li class="pratica-item">
        <span class="pratica-icone" aria-hidden="true">✓</span>
        <span>${escaparHTML(p)}</span>
      </li>
    `)
    .join('');

  // Monta os dados do produtor/protagonista
  const dadosProdutor = `
    <div class="painel-dados-produtor">
      <strong>Protagonista</strong>
      ${escaparHTML(etapa.produtor.nome)} — ${escaparHTML(etapa.produtor.local)}<br />
      ${escaparHTML(etapa.produtor.area)} · ${escaparHTML(etapa.produtor.producao)}
    </div>
  `;

  // Injeta tudo no painel (operação única no DOM para melhor performance)
  els.painelDetalhe.innerHTML = `
    <div class="painel-inner">

      <div class="painel-imagem">
        ${blocoImagem}
        <span class="painel-tag">${escaparHTML(etapa.tag)}</span>
      </div>

      <div class="painel-texto">
        <p class="painel-etapa-numero">Etapa ${escaparHTML(etapa.numero)}</p>
        <h3 class="painel-titulo">${escaparHTML(etapa.titulo)}</h3>
        <p class="painel-descricao">${escaparHTML(etapa.descricao)}</p>
        <ul class="painel-praticas" aria-label="Práticas sustentáveis">
          ${listaPraticas}
        </ul>
        ${dadosProdutor}
      </div>

    </div>
  `;

  // Rola suavemente até o painel para melhor UX em mobile
  els.painelDetalhe.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}


/* ============================================================
   7. RENDERIZAÇÃO DAS MÉTRICAS DE IMPACTO
   Cria os cards e anima os contadores com IntersectionObserver.
   ============================================================ */

/** Gera os cards de métricas e os insere no DOM */
function renderizarMetricas() {
  if (!els.metricasGrid) return;

  const html = metricas.map((m, i) => `
    <div
      class="metrica-card revelar"
      role="listitem"
      style="transition-delay: ${i * 0.08}s"
    >
      <span class="metrica-icone" aria-hidden="true">${m.icone}</span>
      <span
        class="metrica-valor"
        data-valor="${m.valor}"
        data-sufixo="${escaparHTML(m.sufixo)}"
        aria-label="${m.valor}${m.sufixo}"
      >0${escaparHTML(m.sufixo)}</span>
      <span class="metrica-label">${escaparHTML(m.label)}</span>
    </div>
  `).join('');

  els.metricasGrid.innerHTML = html;
}

/**
 * Anima um contador numérico de 0 até o valor-alvo.
 * @param {HTMLElement} el  - Elemento que exibe o número
 * @param {number}      alvo - Valor final
 * @param {string}      sufixo - Sufixo (ex: '%', '')
 */
function animarContador(el, alvo, sufixo) {
  const duracao = 1800; // ms
  const inicio  = performance.now();

  /** Frame de animação via requestAnimationFrame */
  function frame(agora) {
    const decorrido = agora - inicio;
    const progresso = Math.min(decorrido / duracao, 1);
    // Curva easeOutCubic para desaceleração natural
    const ease = 1 - Math.pow(1 - progresso, 3);
    const atual = Math.round(alvo * ease);
    el.textContent = `${atual}${sufixo}`;

    if (progresso < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}


/* ============================================================
   8. HEADER — COMPORTAMENTO AO ROLAR
   Adiciona classe .scrolled ao header quando a página rola.
   ============================================================ */

/** Observa o scroll e alterna a classe .scrolled no header */
function configurarHeader() {
  if (!els.header) return;

  window.addEventListener('scroll', () => {
    els.header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}


/* ============================================================
   9. MENU HAMBURGER (MOBILE)
   Abre e fecha o menu lateral em telas pequenas.
   ============================================================ */

/** Configura o toggle do menu mobile */
function configurarHamburger() {
  if (!els.hamburger || !els.navLinks) return;

  els.hamburger.addEventListener('click', () => {
    const aberto = els.navLinks.classList.toggle('aberto');
    els.hamburger.classList.toggle('aberto', aberto);
    els.hamburger.setAttribute('aria-expanded', aberto);

    // Bloqueia o scroll do body quando o menu está aberto
    document.body.style.overflow = aberto ? 'hidden' : '';
  });

  // Fecha o menu ao clicar em um link de navegação
  els.navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', fecharMenu);
  });

  // Fecha o menu ao pressionar Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && els.navLinks.classList.contains('aberto')) {
      fecharMenu();
    }
  });
}

/** Fecha o menu mobile */
function fecharMenu() {
  els.navLinks.classList.remove('aberto');
  els.hamburger.classList.remove('aberto');
  els.hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}


/* ============================================================
   10. LINK ATIVO NA NAV (SCROLL SPY)
   Destaca o link de navegação da seção visível.
   ============================================================ */

/** Configura o destaque automático do link ativo conforme seção visível */
function configurarNavAtivo() {
  const secoes   = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  if (!secoes.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          const id = entrada.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('ativo', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' } // ativa quando a seção está no meio da tela
  );

  secoes.forEach(s => observer.observe(s));
}


/* ============================================================
   11. REVEAL ON SCROLL (INTERSECTION OBSERVER)
   Anima elementos com .revelar quando entram na viewport.
   Também dispara a animação dos contadores nas métricas.
   ============================================================ */

/** Configura a animação de entrada dos elementos ao scrollar */
function configurarReveal() {
  const alvos = document.querySelectorAll('.revelar');
  if (!alvos.length) return;

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada, _i) => {
        if (!entrada.isIntersecting) return;

        const el = entrada.target;
        el.classList.add('visivel');

        // Se for um card de métrica, dispara o contador
        const valorEl = el.querySelector('.metrica-valor[data-valor]');
        if (valorEl) {
          const alvo   = parseInt(valorEl.dataset.valor, 10);
          const sufixo = valorEl.dataset.sufixo || '';
          animarContador(valorEl, alvo, sufixo);
        }

        // Para de observar depois de revelar (animação acontece só uma vez)
        observer.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );

  alvos.forEach(el => observer.observe(el));
}
