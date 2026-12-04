<template>
  <div class="app-wrapper">
    <!-- CONTEÚDO PRINCIPAL (Fica embaçado e bloqueado quando o login aparece) -->
    <div :class="['conteudo-site', { 'fundo-embacado': modalLoginAberto }]">
      
      <!-- Faixa de Aviso Superior -->
      <div class="top-banner">
        <span>⚡ RAAR COLECIONÁVEIS • PEÇAS ÚNICAS • 15% OFF NO PIX ⚡</span>
      </div>

      <!-- NAVBAR PRINCIPAL -->
      <header class="navbar">
        <div class="nav-esquerda">
          <button class="icon-btn" @click="abrirMenuCategorias" title="Categorias">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <button class="icon-btn" @click="alternarBusca" title="Pesquisar">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>
        </div>

        <div class="nav-centro" @click="resetarTudo">
          <span class="logo-texto">RAA<span class="logo-destaque">R</span></span>
        </div>

        <div class="nav-direita">
          <div class="perfil-wrapper">
            <button class="icon-btn" @click="menuPerfilAberto = !menuPerfilAberto" title="Perfil">
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </button>

            <div v-if="menuPerfilAberto" class="dropdown-perfil">
              <div class="perfil-info">
                <span class="perfil-tag">MEMBRO RAAR</span>
                <strong>{{ usuario.nome }}</strong>
                <span class="perfil-email">{{ usuario.email }}</span>
              </div>
              <button class="btn-sair-perfil" @click="sair">Sair da conta</button>
            </div>
          </div>

          <button class="icon-btn bag-btn" @click="abrirCarrinho" title="Carrinho">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
            <span v-if="carrinho.length > 0" class="bag-badge">{{ carrinho.length }}</span>
          </button>
        </div>
      </header>

      <!-- BARRA DE PESQUISA EXPANSÍVEL -->
      <div v-if="buscaAberta" class="search-bar-container">
        <div class="search-input-box">
          <input
            ref="inputBuscaRef"
            v-model="termoBusca"
            type="text"
            placeholder="Pesquisar relíquia, console, jogador, F1, LEGO..."
          />
          <svg class="search-icon-inner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
        </div>
        <button class="close-search-btn" @click="fecharBusca">✕</button>
      </div>

      <!-- ÁREA PRINCIPAL DO CATÁLOGO -->
      <main class="catalogo-main">
        
        <!-- 1. PÍLULAS DE CATEGORIAS -->
        <div class="categorias-pills">
          <button
            v-for="cat in categoriasMenu"
            :key="cat.nome"
            :class="['pill-cat', { ativo: categoriaSelecionada === cat.nome }]"
            @click="categoriaSelecionada = cat.nome"
          >
            {{ cat.icone }} {{ cat.nome }}
          </button>
        </div>

        <!-- 2. BARRA DE FILTRAR E ORDENAR POR -->
        <div class="toolbar-filtros">
          <div class="filtros-esquerda">
            <span class="toolbar-label">Filtrar:</span>

            <!-- Filtro: Disponível / Oferta -->
            <div class="filtro-dropdown-wrapper">
              <button class="filtro-trigger" @click="alternarDropdownFiltro('disponivel')">
                <span>{{ labelFiltroDisponivel }}</span>
                <span class="chevron">⌄</span>
              </button>
              <div v-if="dropdownAberto === 'disponivel'" class="filtro-menu">
                <button :class="{ ativo: filtroDisponivel === 'todos' }" @click="selecionarFiltroDisponivel('todos')">Todos os itens</button>
                <button :class="{ ativo: filtroDisponivel === 'estoque' }" @click="selecionarFiltroDisponivel('estoque')">Pronta entrega</button>
                <button :class="{ ativo: filtroDisponivel === 'oferta' }" @click="selecionarFiltroDisponivel('oferta')">Apenas com desconto</button>
              </div>
            </div>

            <!-- Filtro: Preço -->
            <div class="filtro-dropdown-wrapper">
              <button class="filtro-trigger" @click="alternarDropdownFiltro('preco')">
                <span>{{ labelFiltroPreco }}</span>
                <span class="chevron">⌄</span>
              </button>
              <div v-if="dropdownAberto === 'preco'" class="filtro-menu">
                <button :class="{ ativo: filtroPreco === 'todos' }" @click="selecionarFiltroPreco('todos')">Qualquer preço</button>
                <button :class="{ ativo: filtroPreco === 'ate1500' }" @click="selecionarFiltroPreco('ate1500')">Até R$ 1.500</button>
                <button :class="{ ativo: filtroPreco === '1500a3500' }" @click="selecionarFiltroPreco('1500a3500')">R$ 1.500 a R$ 3.500</button>
                <button :class="{ ativo: filtroPreco === 'acima3500' }" @click="selecionarFiltroPreco('acima3500')">Acima de R$ 3.500</button>
              </div>
            </div>

            <!-- Filtro: Época / Ano -->
            <div class="filtro-dropdown-wrapper">
              <button class="filtro-trigger" @click="alternarDropdownFiltro('epoca')">
                <span>{{ labelFiltroEpoca }}</span>
                <span class="chevron">⌄</span>
              </button>
              <div v-if="dropdownAberto === 'epoca'" class="filtro-menu">
                <button :class="{ ativo: filtroEpoca === 'todos' }" @click="selecionarFiltroEpoca('todos')">Todas as décadas</button>
                <button :class="{ ativo: filtroEpoca === '90' }" @click="selecionarFiltroEpoca('90')">Clássicos (Anos 80/90)</button>
                <button :class="{ ativo: filtroEpoca === '2000' }" @click="selecionarFiltroEpoca('2000')">Anos 2000</button>
                <button :class="{ ativo: filtroEpoca === 'recentes' }" @click="selecionarFiltroEpoca('recentes')">2010 em diante</button>
              </div>
            </div>

            <button v-if="temAlgumFiltroAtivo" class="btn-reset-inline" @click="resetarTudo">
              Limpar ✕
            </button>
          </div>

          <div class="filtros-direita">
            <label for="select-ordem" class="toolbar-label">Ordenar por:</label>
            <div class="select-wrapper">
              <select id="select-ordem" v-model="ordenacao" class="select-ordenar">
                <option value="destaque">Em destaque</option>
                <option value="menor-preco">Preço: menor ao maior</option>
                <option value="maior-preco">Preço: maior ao menor</option>
                <option value="mais-antigos">Ano: mais antigos</option>
                <option value="mais-recentes">Ano: mais recentes</option>
              </select>
            </div>
            <span class="contador-produtos">
              {{ produtosFiltradosEOrdenados.length }} {{ produtosFiltradosEOrdenados.length === 1 ? 'produto' : 'produtos' }}
            </span>
          </div>
        </div>

        <!-- 3. GRID DE PRODUTOS -->
        <p v-if="produtosFiltradosEOrdenados.length === 0" class="sem-resultados">
          Nenhuma peça encontrada com os filtros selecionados.
        </p>

        <div v-else class="grid-produtos">
          <ProductCard
            v-for="item in produtosFiltradosEOrdenados"
            :key="item.id"
            :produto="item"
            @adicionar="adicionarAoCarrinho"
          />
        </div>
      </main>
    </div>

    <!-- GAVETA ESQUERDA: MENU DE CATEGORIAS -->
    <div v-if="menuCategoriasAberto" class="drawer-backdrop" @click.self="menuCategoriasAberto = false">
      <aside class="drawer drawer-esquerda">
        <div class="drawer-topo-esq">
          <button class="icon-btn" @click="menuCategoriasAberto = false">✕</button>
          <button class="icon-btn" @click="menuCategoriasAberto = false; alternarBusca()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>
        </div>

        <nav class="lista-categorias-drawer">
          <button
            v-for="cat in categoriasMenu"
            :key="cat.nome"
            :class="['cat-drawer-item', { ativo: categoriaSelecionada === cat.nome }]"
            @click="selecionarCategoria(cat.nome)"
          >
            <span>{{ cat.icone }} {{ cat.nome }}</span>
            <span class="seta">→</span>
          </button>
        </nav>
      </aside>
    </div>

    <!-- GAVETA DIREITA: CARRINHO / SACOLA -->
    <div v-if="carrinhoAberto" class="drawer-backdrop" @click.self="carrinhoAberto = false">
      <aside class="drawer drawer-direita">
        <div class="drawer-header-dir">
          <h3>CARRINHO ({{ carrinho.length }})</h3>
          <button class="icon-btn" @click="carrinhoAberto = false">✕</button>
        </div>

        <div v-if="carrinho.length === 0" class="carrinho-vazio-box">
          <p class="vazio-titulo">Seu carrinho está vazio</p>
          <button class="btn-continuar" @click="carrinhoAberto = false">
            CONTINUAR COMPRANDO
          </button>

          <div class="complete-carrinho">
            <h4>Complete seu carrinho</h4>
            <div class="sugestao-card">
              <img :src="produtos[0].imagem" :alt="produtos[0].nome" />
              <div class="sugestao-info">
                <strong>{{ produtos[0].nome }}</strong>
                <p class="sugestao-preco">R$ {{ produtos[0].preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</p>
                <button class="btn-add-sugestao" @click="adicionarAoCarrinho(produtos[0])">
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="carrinho-cheio-box">
          <ul class="itens-drawer-lista">
            <li v-for="(item, index) in carrinho" :key="index" class="item-drawer">
              <img :src="item.imagem" :alt="item.nome" />
              <div class="item-drawer-detalhes">
                <strong>{{ item.nome }}</strong>
                <span class="item-drawer-cat">{{ item.categoria }} • {{ item.ano }}</span>
                <p class="item-drawer-preco">R$ {{ item.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</p>
              </div>
              <button class="btn-lixeira" @click="removerItem(index)" title="Remover">✕</button>
            </li>
          </ul>

          <div class="drawer-footer-dir">
            <div class="subtotal-row">
              <span>Subtotal</span>
              <strong>R$ {{ totalCarrinho.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</strong>
            </div>
            <div class="subtotal-row pix-total">
              <span>No PIX (15% OFF)</span>
              <strong>R$ {{ (totalCarrinho * 0.85).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</strong>
            </div>
            <button class="btn-checkout" @click="finalizarReserva">
              FINALIZAR PEDIDO
            </button>
          </div>
        </div>
      </aside>
    </div>

    <!-- MODAL CENTRAL DE LOGIN COM BLOQUEIO E FUNDO EMBAÇADO -->
    <Transition name="fade">
      <div v-if="modalLoginAberto" class="overlay-bloqueio">
        <div class="login-modal">
          <div class="badge">ACESSO RESTRITO</div>
          <h2>Identifique-se para continuar</h2>
          <p class="subtitulo">
            Para explorar o acervo exclusivo da RAAR e reservar peças, identifique-se abaixo.
          </p>

          <form @submit.prevent="fazerLoginModal">
            <div class="campo">
              <label>E-mail de Acesso</label>
              <input v-model="email" type="email" placeholder="adminraar@hotmail.com" required />
            </div>

            <div class="campo">
              <label>Senha</label>
              <input v-model="senha" type="password" placeholder="123456" required />
            </div>

            <p v-if="erroLogin" class="mensagem-erro">{{ erroLogin }}</p>

            <button type="submit" class="btn-desbloquear">
              Desbloquear Acervo
            </button>
          </form>

          <div class="dica-teste" @click="preencherTeste" title="Clique para preencher">
            Acesso rápido demo: <strong>adminraar@hotmail.com</strong> / <strong>123456</strong>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import ProductCard from '../components/ProductCard.vue'

document.title = 'RAAR — Acervo de Colecionáveis'


const imagensProjeto = import.meta.glob(
  ['../../**/*.{png,jpg,jpeg,webp}', '../**/*.{png,jpg,jpeg,webp}'],
  { eager: true, import: 'default' }
)

const normalizar = (str) =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')

const getAssetUrl = (nomeArquivo) => {
  const alvo = normalizar(nomeArquivo.replace(/\.[^/.]+$/, ''))
  for (const [caminho, url] of Object.entries(imagensProjeto)) {
    const nomeNoDisco = caminho.split('/').pop().replace(/\.[^/.]+$/, '')
    if (normalizar(nomeNoDisco) === alvo) {
      return url
    }
  }
  console.warn('Não achou:', nomeArquivo, '| Ficheiros encontrados no projeto:', Object.keys(imagensProjeto))
  return ''
}

// Estados de Usuário e Modal
const usuario = ref({ nome: 'Visitante', email: '' })
const estaLogado = ref(false)
const modalLoginAberto = ref(false)
const email = ref('')
const senha = ref('')
const erroLogin = ref('')

const usuarioValido = {
  email: 'adminraar@hotmail.com',
  senha: '123456',
  nome: 'Funcionario RAAR'
}

// Estados dos Menus e Gavetas
const menuCategoriasAberto = ref(false)
const carrinhoAberto = ref(false)
const menuPerfilAberto = ref(false)
const buscaAberta = ref(false)
const inputBuscaRef = ref(null)

// Estados de Filtro e Ordenação
const termoBusca = ref('')
const categoriaSelecionada = ref('Todos')
const dropdownAberto = ref(null)
const filtroDisponivel = ref('todos')
const filtroPreco = ref('todos')
const filtroEpoca = ref('todos')
const ordenacao = ref('destaque')
const carrinho = ref([])

const categoriasMenu = [
  { nome: 'Todos', icone: '🔥' },
  { nome: 'Em Oferta', icone: '🏷️' },
  { nome: 'Tecnologia', icone: '🕹️' },
  { nome: 'Esportes', icone: '⚽' },
  { nome: 'Geek', icone: '🧱' },
  { nome: 'Automobilismo', icone: '🏎️' },
  { nome: 'Autografados', icone: '✍️' }
]

const produtos = ref([
  // Tecnologia
  {
    id: 1,
    nome: 'Super Nintendo (SNES) Jr. Completo na Caixa',
    categoria: 'Tecnologia',
    ano: '1997',
    precoAntigo: 2299.90,
    preco: 1450.00,
    imagem: getAssetUrl('Super Nintendo Jr. em Estúdio Retrô.png')
  },
  {
    id: 2,
    nome: 'Nintendo 64 Atomic Purple Translúcido',
    categoria: 'Tecnologia',
    ano: '1998',
    preco: 1320.00,
    imagem: getAssetUrl('Nintendo 64 Roxo Translúcido em Estúdio.png')
  },
  {
    id: 3,
    nome: 'Game Boy Color Edição Especial Pikachu',
    categoria: 'Tecnologia',
    ano: '1999',
    precoAntigo: 1890.00,
    preco: 1190.00,
    imagem: getAssetUrl('Console Pokémon Amarela com Pikachu.png')
  },

  // Esportes
  {
    id: 4,
    nome: 'Bola Adidas Jabulani — Copa 2010 (Match Ball)',
    categoria: 'Esportes',
    ano: '2010',
    precoAntigo: 3600.00,
    preco: 2850.00,
    imagem: getAssetUrl('Bola Jabulani Dourada em Fundo Preto.png')
  },
  {
    id: 5,
    nome: 'Bola Adidas Teamgeist — Copa 2006 Alemanha',
    categoria: 'Esportes',
    ano: '2006',
    preco: 2100.00,
    imagem: getAssetUrl('Bola Teamgeist 2006 em Estúdio.png')
  },
  {
    id: 6,
    nome: 'Adidas Predator Mania Champagne (Couro Canguru)',
    categoria: 'Esportes',
    ano: '2002',
    preco: 2950.00,
    imagem: getAssetUrl('Chuteira clássica creme, preta e vermelha.png')
  },
  {
    id: 7,
    nome: 'Camisa Seleção Brasil 1998 — Ronaldo #9',
    categoria: 'Esportes',
    ano: '1998',
    precoAntigo: 1690.00,
    preco: 1290.00,
    imagem: getAssetUrl('Camisa Retrô do Brasil em Destaque.png')
  },
  {
    id: 8,
    nome: 'Camisa Retrô AC Milan Edição Colecionador',
    categoria: 'Esportes',
    ano: '2007',
    preco: 980.00,
    imagem: getAssetUrl('Camisa AC Milan em Destaque.png')
  },

  // Geek
  {
    id: 9,
    nome: 'LEGO Star Wars Millennium Falcon UCS (5197 pcs)',
    categoria: 'Geek',
    ano: '2007',
    precoAntigo: 7200.00,
    preco: 5800.00,
    imagem: getAssetUrl('Millennium Falcon de LEGO em Detalhes.png')
  },
  {
    id: 10,
    nome: 'LEGO Castelo Medieval Black Falcons Fortress',
    categoria: 'Geek',
    ano: '1986',
    preco: 1750.00,
    imagem: getAssetUrl('Castelo Medieval LEGO com Cavaleiros Azuis.png')
  },

  // Automobilismo
  {
    id: 11,
    nome: 'Fórmula 1 — Mercedes AMG W14 (1642 peças)',
    categoria: 'Automobilismo',
    ano: '2023',
    precoAntigo: 1199.90,
    preco: 299.90,
    imagem: getAssetUrl('Carro de F1 LEGO Preto e Turquesa.png')
  },
  {
    id: 12,
    nome: 'Ferrari 488 GTE Endurance Edition (1677 peças)',
    categoria: 'Automobilismo',
    ano: '2022',
    precoAntigo: 1199.90,
    preco: 319.90,
    imagem: getAssetUrl('Carro de Corrida LEGO Italiano em Destaque.png')
  },
  {
    id: 13,
    nome: 'Miniatura Fórmula 1 Edição Colecionador 1:18',
    categoria: 'Automobilismo',
    ano: '1991',
    preco: 1490.00,
    imagem: getAssetUrl('Modelo de Fórmula 1 em Reflexo Espelhado.png')
  },

  // Autografados
  {
    id: 14,
    nome: 'Camisa Santos FC Autografada emoldurada (Com COA)',
    categoria: 'Autografados',
    ano: '2012',
    preco: 6500.00,
    imagem: getAssetUrl('Camisa Santos FC Autografada emoldurada.png')
  },
  {
    id: 15,
    nome: 'Capacete Réplica 1:2 Assinado Ayrton Senna 1991',
    categoria: 'Autografados',
    ano: '1991',
    precoAntigo: 9500.00,
    preco: 7900.00,
    imagem: getAssetUrl('Capacete de Corrida Ayrton Senna.png')
  }
])

// Labels dinâmicos dos botões de filtro
const labelFiltroDisponivel = computed(() => {
  if (filtroDisponivel.value === 'oferta') return 'Em oferta'
  if (filtroDisponivel.value === 'estoque') return 'Em estoque'
  return 'Disponível'
})

const labelFiltroPreco = computed(() => {
  if (filtroPreco.value === 'ate1500') return 'Até R$ 1.500'
  if (filtroPreco.value === '1500a3500') return 'R$ 1.500 - 3.500'
  if (filtroPreco.value === 'acima3500') return '+ R$ 3.500'
  return 'Preço'
})

const labelFiltroEpoca = computed(() => {
  if (filtroEpoca.value === '90') return 'Anos 80/90'
  if (filtroEpoca.value === '2000') return 'Anos 2000'
  if (filtroEpoca.value === 'recentes') return '2010+'
  return 'Mais filtros'
})

const temAlgumFiltroAtivo = computed(() => {
  return (
    categoriaSelecionada.value !== 'Todos' ||
    filtroDisponivel.value !== 'todos' ||
    filtroPreco.value !== 'todos' ||
    filtroEpoca.value !== 'todos' ||
    termoBusca.value !== ''
  )
})

// Filtragem + Ordenação combinadas
const produtosFiltradosEOrdenados = computed(() => {
  const filtrados = produtos.value.filter(p => {
    if (categoriaSelecionada.value === 'Em Oferta') {
      if (!(p.precoAntigo && p.precoAntigo > p.preco)) return false
    } else if (categoriaSelecionada.value !== 'Todos') {
      if (p.categoria !== categoriaSelecionada.value) return false
    }

    if (filtroDisponivel.value === 'oferta') {
      if (!(p.precoAntigo && p.precoAntigo > p.preco)) return false
    }

    if (filtroPreco.value === 'ate1500' && p.preco > 1500) return false
    if (filtroPreco.value === '1500a3500' && (p.preco < 1500 || p.preco > 3500)) return false
    if (filtroPreco.value === 'acima3500' && p.preco <= 3500) return false

    const anoNum = Number(p.ano)
    if (filtroEpoca.value === '90' && anoNum >= 2000) return false
    if (filtroEpoca.value === '2000' && (anoNum < 2000 || anoNum >= 2010)) return false
    if (filtroEpoca.value === 'recentes' && anoNum < 2010) return false

    const termo = termoBusca.value.toLowerCase()
    const bateTexto =
      p.nome.toLowerCase().includes(termo) ||
      p.categoria.toLowerCase().includes(termo) ||
      p.ano.includes(termo)

    return bateTexto
  })

  const lista = [...filtrados]
  if (ordenacao.value === 'menor-preco') {
    lista.sort((a, b) => a.preco - b.preco)
  } else if (ordenacao.value === 'maior-preco') {
    lista.sort((a, b) => b.preco - a.preco)
  } else if (ordenacao.value === 'mais-antigos') {
    lista.sort((a, b) => Number(a.ano) - Number(b.ano))
  } else if (ordenacao.value === 'mais-recentes') {
    lista.sort((a, b) => Number(b.ano) - Number(a.ano))
  }
  return lista
})

const totalCarrinho = computed(() => {
  return carrinho.value.reduce((soma, item) => soma + item.preco, 0)
})

function alternarDropdownFiltro(tipo) {
  dropdownAberto.value = dropdownAberto.value === tipo ? null : tipo
}

function selecionarFiltroDisponivel(val) {
  filtroDisponivel.value = val
  dropdownAberto.value = null
}

function selecionarFiltroPreco(val) {
  filtroPreco.value = val
  dropdownAberto.value = null
}

function selecionarFiltroEpoca(val) {
  filtroEpoca.value = val
  dropdownAberto.value = null
}

function resetarTudo() {
  categoriaSelecionada.value = 'Todos'
  filtroDisponivel.value = 'todos'
  filtroPreco.value = 'todos'
  filtroEpoca.value = 'todos'
  ordenacao.value = 'destaque'
  termoBusca.value = ''
  dropdownAberto.value = null
}

function abrirMenuCategorias() {
  menuPerfilAberto.value = false
  dropdownAberto.value = null
  menuCategoriasAberto.value = true
}

function selecionarCategoria(cat) {
  categoriaSelecionada.value = cat
  menuCategoriasAberto.value = false
}

function abrirCarrinho() {
  menuPerfilAberto.value = false
  dropdownAberto.value = null
  carrinhoAberto.value = true
}

async function alternarBusca() {
  buscaAberta.value = !buscaAberta.value
  menuPerfilAberto.value = false
  if (buscaAberta.value) {
    await nextTick()
    inputBuscaRef.value?.focus()
  }
}

function fecharBusca() {
  buscaAberta.value = false
  termoBusca.value = ''
}

function adicionarAoCarrinho(produto) {
  if (!estaLogado.value) {
    modalLoginAberto.value = true
    return
  }
  carrinho.value.push(produto)
  carrinhoAberto.value = true
}

function removerItem(index) {
  carrinho.value.splice(index, 1)
}

function finalizarReserva() {
  alert(`Pedido confirmado para ${usuario.value.nome}! Total no PIX: R$ ${(totalCarrinho.value * 0.85).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`)
  carrinho.value = []
  carrinhoAberto.value = false
}

function preencherTeste() {
  email.value = usuarioValido.email
  senha.value = usuarioValido.senha
}

function fazerLoginModal() {
  erroLogin.value = ''
  if (email.value === usuarioValido.email && senha.value === usuarioValido.senha) {
    const dadosUsuario = { nome: usuarioValido.nome, email: usuarioValido.email }
    localStorage.setItem('usuarioLogado', JSON.stringify(dadosUsuario))
    usuario.value = dadosUsuario
    estaLogado.value = true
    modalLoginAberto.value = false
  } else {
    erroLogin.value = 'E-mail ou senha incorretos.'
  }
}

onMounted(() => {
  const dados = localStorage.getItem('usuarioLogado')
  if (dados) {
    usuario.value = JSON.parse(dados)
    estaLogado.value = true
  } else {
    setTimeout(() => {
      if (!estaLogado.value) {
        modalLoginAberto.value = true
      }
    }, 2000)
  }
})

function sair() {
  localStorage.removeItem('usuarioLogado')
  usuario.value = { nome: 'Visitante', email: '' }
  estaLogado.value = false
  menuPerfilAberto.value = false
  email.value = ''
  senha.value = ''
  modalLoginAberto.value = true
}
</script>

<style scoped>
.app-wrapper {
  position: relative;
  min-height: 100vh;
}

.conteudo-site {
  transition: filter 0.4s ease, opacity 0.4s ease;
}

.fundo-embacado {
  filter: blur(8px) brightness(0.55);
  pointer-events: none;
  user-select: none;
}

.top-banner {
  background-color: #e10600;
  color: #ffffff;
  text-align: center;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 7px 12px;
}

.navbar {
  background-color: #111113;
  border-bottom: 1px solid #222225;
  height: 68px;
  padding: 0 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-esquerda,
.nav-direita {
  display: flex;
  align-items: center;
  gap: 18px;
}

.icon-btn {
  background: transparent;
  border: none;
  color: #f4f4f5;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  transition: color 0.2s, transform 0.15s;
}

.icon-btn:hover {
  color: #e10600;
  transform: scale(1.06);
}

.nav-centro {
  cursor: pointer;
  user-select: none;
}

.logo-texto {
  font-size: 1.55rem;
  font-weight: 900;
  letter-spacing: 2px;
  color: #ffffff;
}

.logo-destaque {
  color: #e10600;
}

.bag-btn {
  position: relative;
}

.bag-badge {
  position: absolute;
  top: 0;
  right: -2px;
  background: #e10600;
  color: white;
  font-size: 0.65rem;
  font-weight: 800;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.perfil-wrapper {
  position: relative;
}

.dropdown-perfil {
  position: absolute;
  right: 0;
  top: 44px;
  width: 240px;
  background: #161618;
  border: 1px solid #2e2e32;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.7);
  z-index: 200;
}

.perfil-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid #27272a;
}

.perfil-tag {
  font-size: 0.65rem;
  font-weight: 800;
  color: #e10600;
  letter-spacing: 1px;
}

.perfil-info strong {
  font-size: 0.95rem;
  color: #ffffff;
}

.perfil-email {
  font-size: 0.8rem;
  color: #a1a1aa;
}

.btn-sair-perfil {
  width: 100%;
  background: rgba(225, 6, 0, 0.15);
  color: #ff4d4d;
  border: 1px solid rgba(225, 6, 0, 0.4);
  padding: 8px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
}

.btn-sair-perfil:hover {
  background: #e10600;
  color: white;
}

.search-bar-container {
  background: #111113;
  border-bottom: 1px solid #27272a;
  padding: 14px 28px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
}

.search-input-box {
  position: relative;
  width: 100%;
  max-width: 620px;
}

.search-input-box input {
  width: 100%;
  background: #18181b;
  border: 1px solid #3f3f46;
  border-radius: 999px;
  padding: 12px 44px 12px 20px;
  color: #ffffff;
  font-size: 0.95rem;
}

.search-input-box input:focus {
  outline: none;
  border-color: #e10600;
}

.search-icon-inner {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #a1a1aa;
}

.close-search-btn {
  background: transparent;
  border: none;
  color: #a1a1aa;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 6px;
}

.catalogo-main {
  max-width: 1220px;
  margin: 0 auto;
  padding: 28px 24px 60px;
}

.categorias-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}

.pill-cat {
  background: #141416;
  color: #e4e4e7;
  border: 1px solid #27272a;
  padding: 10px 20px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pill-cat:hover {
  border-color: #52525b;
  background: #1c1c1f;
}

.pill-cat.ativo {
  background: #e10600;
  color: #ffffff;
  border-color: #e10600;
}

.toolbar-filtros {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 0 24px;
  font-size: 0.88rem;
  color: #a1a1aa;
}

.filtros-esquerda,
.filtros-direita {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.toolbar-label {
  color: #71717a;
}

.filtro-dropdown-wrapper {
  position: relative;
}

.filtro-trigger {
  background: transparent;
  border: none;
  color: #d4d4d8;
  font-size: 0.88rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 2px;
  transition: color 0.2s;
}

.filtro-trigger:hover {
  color: #ffffff;
}

.chevron {
  font-size: 1rem;
  line-height: 1;
  transform: translateY(-2px);
}

.filtro-menu {
  position: absolute;
  top: 32px;
  left: 0;
  min-width: 200px;
  background: #141416;
  border: 1px solid #27272a;
  border-radius: 10px;
  padding: 6px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.75);
  z-index: 90;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.filtro-menu button {
  background: transparent;
  border: none;
  color: #d4d4d8;
  text-align: left;
  padding: 9px 12px;
  border-radius: 6px;
  font-size: 0.84rem;
  cursor: pointer;
}

.filtro-menu button:hover,
.filtro-menu button.ativo {
  background: #27272a;
  color: #ffffff;
  font-weight: 600;
}

.btn-reset-inline {
  background: rgba(225, 6, 0, 0.15);
  color: #ff4d4d;
  border: 1px solid rgba(225, 6, 0, 0.3);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  cursor: pointer;
}

.select-ordenar {
  background: #0b0b0c;
  color: #e4e4e7;
  border: 1px solid #27272a;
  border-radius: 8px;
  padding: 9px 14px;
  font-size: 0.86rem;
  cursor: pointer;
  outline: none;
}

.select-ordenar:hover,
.select-ordenar:focus {
  border-color: #52525b;
}

.contador-produtos {
  color: #71717a;
  font-size: 0.86rem;
}

.grid-produtos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
  gap: 26px;
}

.sem-resultados {
  text-align: center;
  color: #a1a1aa;
  padding: 50px 0;
}

/* DRAWERS */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  z-index: 500;
  display: flex;
}

.drawer {
  background: #0d0d0f;
  width: 100%;
  max-width: 380px;
  height: 100%;
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.drawer-esquerda {
  border-right: 1px solid #27272a;
  margin-right: auto;
}

.drawer-topo-esq {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 20px;
  border-bottom: 1px solid #27272a;
  margin-bottom: 20px;
}

.lista-categorias-drawer {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cat-drawer-item {
  background: transparent;
  border: none;
  color: #f4f4f5;
  font-size: 1.05rem;
  font-weight: 500;
  padding: 14px 12px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: background 0.2s;
}

.cat-drawer-item:hover,
.cat-drawer-item.ativo {
  background: #18181b;
  color: #e10600;
}

.drawer-direita {
  border-left: 1px solid #27272a;
  margin-left: auto;
}

.drawer-header-dir {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid #27272a;
}

.drawer-header-dir h3 {
  font-size: 0.95rem;
  letter-spacing: 1px;
  font-weight: 800;
}

.carrinho-vazio-box {
  padding-top: 40px;
  text-align: center;
}

.vazio-titulo {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 20px;
}

.btn-continuar {
  width: 100%;
  background: transparent;
  color: #ffffff;
  border: 1px solid #3f3f46;
  padding: 13px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 1px;
  cursor: pointer;
  margin-bottom: 36px;
}

.complete-carrinho {
  text-align: left;
  border-top: 1px solid #27272a;
  padding-top: 24px;
}

.complete-carrinho h4 {
  font-size: 0.95rem;
  margin-bottom: 14px;
}

.sugestao-card {
  background: #141416;
  border: 1px solid #27272a;
  border-radius: 10px;
  padding: 12px;
  display: flex;
  gap: 12px;
  align-items: center;
}

.sugestao-card img {
  width: 75px;
  height: 75px;
  object-fit: cover;
  border-radius: 6px;
}

.sugestao-info {
  flex: 1;
}

.sugestao-info strong {
  font-size: 0.85rem;
  display: block;
  margin-bottom: 4px;
}

.sugestao-preco {
  color: #bef264;
  font-weight: 800;
  font-size: 0.95rem;
  margin-bottom: 8px;
}

.btn-add-sugestao {
  width: 100%;
  background: #e10600;
  color: white;
  border: none;
  padding: 7px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
}

.carrinho-cheio-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: 16px;
  overflow-y: auto;
}

.itens-drawer-lista {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item-drawer {
  display: flex;
  gap: 12px;
  align-items: center;
  background: #141416;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #27272a;
}

.item-drawer img {
  width: 56px;
  height: 56px;
  object-fit: cover;
  border-radius: 6px;
}

.item-drawer-detalhes {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.item-drawer-detalhes strong {
  font-size: 0.85rem;
}

.item-drawer-cat {
  font-size: 0.75rem;
  color: #a1a1aa;
}

.item-drawer-preco {
  font-size: 0.9rem;
  font-weight: 700;
  color: #bef264;
  margin-top: 4px;
}

.btn-lixeira {
  background: transparent;
  border: none;
  color: #a1a1aa;
  cursor: pointer;
  padding: 4px;
}

.drawer-footer-dir {
  border-top: 1px solid #27272a;
  padding-top: 16px;
  margin-top: 16px;
}

.subtotal-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.95rem;
}

.subtotal-row.pix-total {
  color: #bef264;
  margin-bottom: 16px;
}

.btn-checkout {
  width: 100%;
  background: #e10600;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 999px;
  font-weight: 800;
  letter-spacing: 1px;
  cursor: pointer;
}

/* MODAL DE LOGIN */
.overlay-bloqueio {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 20px;
}

.login-modal {
  background: #141416;
  border: 1px solid #e10600;
  padding: 36px 32px;
  border-radius: 14px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.85);
  width: 100%;
  max-width: 400px;
}

.badge {
  display: inline-block;
  background: rgba(225, 6, 0, 0.15);
  color: #ff4d4d;
  border: 1px solid rgba(225, 6, 0, 0.4);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  padding: 4px 10px;
  border-radius: 6px;
  margin-bottom: 12px;
}

.login-modal h2 {
  font-size: 1.45rem;
  color: #ffffff;
  margin-bottom: 8px;
}

.subtitulo {
  color: #a1a1aa;
  font-size: 0.9rem;
  line-height: 1.45;
  margin-bottom: 22px;
}

.campo {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

.campo label {
  margin-bottom: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #e4e4e7;
}

.campo input {
  padding: 11px 12px;
  background: #0b0b0c;
  border: 1px solid #3f3f46;
  border-radius: 6px;
  color: #ffffff;
  font-size: 0.95rem;
}

.campo input:focus {
  outline: none;
  border-color: #e10600;
}

.mensagem-erro {
  color: #ff4d4d;
  background: rgba(225, 6, 0, 0.12);
  border: 1px solid rgba(225, 6, 0, 0.3);
  padding: 8px 10px;
  border-radius: 6px;
  margin-bottom: 15px;
  font-size: 0.85rem;
}

.btn-desbloquear {
  width: 100%;
  padding: 12px;
  background: #e10600;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
}

.dica-teste {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid #27272a;
  text-align: center;
  font-size: 0.8rem;
  color: #a1a1aa;
  cursor: pointer;
}

.dica-teste:hover {
  color: #ffffff;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>