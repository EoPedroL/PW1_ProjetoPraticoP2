<template>
  <div class="app-wrapper">
    <!-- CONTEÚDO PRINCIPAL (Fica embaçado e bloqueado quando o login aparece) -->
    <div :class="['conteudo-site', { 'fundo-embacado': modalLoginAberto }]">
      
      <!-- Faixa de Aviso Superior -->
      <div class="top-banner">
        <span> ACERVO EXCLUSIVO DE COLECIONADORES • PEÇAS CERTIFICADAS </span>
      </div>

      <!-- NAVBAR PRINCIPAL (Estilo Referência) -->
      <header class="navbar">
        <!-- Canto Esquerdo: Menu 3 Linhas + Lupa -->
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

        <!-- Centro: Logo -->
        <div class="nav-centro" @click="categoriaSelecionada = 'Todos'; termoBusca = ''">
          <span class="logo-texto">RELIC<span class="logo-destaque">VAULT</span></span>
        </div>

        <!-- Canto Direito: Perfil + Bolsa/Carrinho -->
        <div class="nav-direita">
          <div class="perfil-wrapper">
            <button class="icon-btn" @click="menuPerfilAberto = !menuPerfilAberto" title="Perfil">
              <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </button>

            <!-- Dropdown de Perfil (Nome, E-mail e Sair) -->
            <div v-if="menuPerfilAberto" class="dropdown-perfil">
              <div class="perfil-info">
                <span class="perfil-tag">CURADOR ATIVO</span>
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

      <!-- BARRA DE PESQUISA EXPANSÍVEL (Igual à imagem 3) -->
      <div v-if="buscaAberta" class="search-bar-container">
        <div class="search-input-box">
          <input
            ref="inputBuscaRef"
            v-model="termoBusca"
            type="text"
            placeholder="Pesquisar relíquia, console, jogador, ano..."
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
        <div class="cabecalho-secao">
          <div>
            <h2>{{ categoriaSelecionada === 'Todos' ? 'Todas as Relíquias' : categoriaSelecionada }}</h2>
            <p>{{ produtosFiltrados.length }} {{ produtosFiltrados.length === 1 ? 'peça disponível' : 'peças disponíveis' }}</p>
          </div>

          <button v-if="categoriaSelecionada !== 'Todos' || termoBusca" class="btn-limpar-filtro" @click="categoriaSelecionada = 'Todos'; termoBusca = ''">
            Limpar filtros ✕
          </button>
        </div>

        <p v-if="produtosFiltrados.length === 0" class="sem-resultados">
          Nenhuma peça encontrada para "{{ termoBusca }}".
        </p>

        <div v-else class="grid-produtos">
          <ProductCard
            v-for="item in produtosFiltrados"
            :key="item.id"
            :produto="item"
            @adicionar="adicionarAoCarrinho"
          />
        </div>
      </main>
    </div>

    <!-- GAVETA ESQUERDA: MENU DE CATEGORIAS (Igual à imagem 4) -->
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

    <!-- GAVETA DIREITA: CARRINHO / SACOLA (Igual à imagem 2) -->
    <div v-if="carrinhoAberto" class="drawer-backdrop" @click.self="carrinhoAberto = false">
      <aside class="drawer drawer-direita">
        <div class="drawer-header-dir">
          <h3>CARRINHO ({{ carrinho.length }})</h3>
          <button class="icon-btn" @click="carrinhoAberto = false">✕</button>
        </div>

        <!-- Estado Vazio + Sugestão "Complete seu carrinho" -->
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

        <!-- Lista de Itens no Carrinho -->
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
            <button class="btn-checkout" @click="finalizarReserva">
              FINALIZAR RESERVA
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
            Para explorar o acervo completo e reservar relíquias, faça login no cofre.
          </p>

          <form @submit.prevent="fazerLoginModal">
            <div class="campo">
              <label>E-mail de Acesso</label>
              <input v-model="email" type="email" placeholder="admin@teste.com" required />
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
            Acesso rápido demo: <strong>admin@teste.com</strong> / <strong>123456</strong>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import ProductCard from '../components/ProductCard.vue'

// Estados de Usuário e Modal de Bloqueio
const usuario = ref({ nome: 'Visitante', email: '' })
const estaLogado = ref(false)
const modalLoginAberto = ref(false)
const email = ref('')
const senha = ref('')
const erroLogin = ref('')

const usuarioValido = {
  email: 'admin@teste.com',
  senha: '123456',
  nome: 'Curador Admin'
}

// Estados dos Menus e Gavetas
const menuCategoriasAberto = ref(false)
const carrinhoAberto = ref(false)
const menuPerfilAberto = ref(false)
const buscaAberta = ref(false)
const inputBuscaRef = ref(null)

// Estados de Filtro e Carrinho
const termoBusca = ref('')
const categoriaSelecionada = ref('Todos')
const carrinho = ref([])

const categoriasMenu = [
  { nome: 'Todos', icone: '🔥' },
  { nome: 'Tecnologia', icone: '🕹️' },
  { nome: 'Esportes', icone: '⚽' },
  { nome: 'Geek', icone: '🧱' }
]

const produtos = ref([
  // Tecnologia
  {
    id: 1,
    nome: 'Super Nintendo (SNES) na Caixa',
    categoria: 'Tecnologia',
    raridade: 'Lendário',
    ano: '1997',
    descricao: 'Console original completo com berço de isopor, manuais, 1 controle e Super Mario World.',
    preco: 1450.00,
    imagem: 'https://placehold.co/300x220/141416/e11d48?text=SNES+1997'
  },
  {
    id: 2,
    nome: 'Nintendo 64 Atomic Purple Translúcido',
    categoria: 'Tecnologia',
    raridade: 'Edição Limitada',
    ano: '1998',
    descricao: 'Versão roxa transparente com Expansion Pak instalado e controle analógico original firme.',
    preco: 1320.00,
    imagem: 'https://placehold.co/300x220/141416/a855f7?text=N64+Atomic+Purple'
  },

  // Esportes
  {
    id: 3,
    nome: 'Bola Adidas Jabulani — Copa 2010',
    categoria: 'Esportes',
    raridade: 'Edição Limitada',
    ano: '2010',
    descricao: 'Official Match Ball da Copa da África do Sul com selo FIFA Approved e caixa original.',
    preco: 2850.00,
    imagem: 'https://placehold.co/300x220/141416/eab308?text=Jabulani+2010'
  },
  {
    id: 4,
    nome: 'Bola Adidas Teamgeist — Copa 2006',
    categoria: 'Esportes',
    raridade: 'Lendário',
    ano: '2006',
    descricao: 'Modelo oficial da Copa da Alemanha com painéis termossoldados e acabamento dourado.',
    preco: 2100.00,
    imagem: 'https://placehold.co/300x220/141416/f97316?text=Teamgeist+2006'
  },
  {
    id: 5,
    nome: 'Nike Mercurial Vapor R9 Cromada',
    categoria: 'Esportes',
    raridade: 'Lendário',
    ano: '2002',
    descricao: 'Chuteira icônica usada por Ronaldo Fenômeno na Copa de 2002, travas SG e sacola original.',
    preco: 3400.00,
    imagem: 'https://placehold.co/300x220/141416/38bdf8?text=Mercurial+R9+2002'
  },
  {
    id: 6,
    nome: 'Adidas Predator Mania Champagne',
    categoria: 'Esportes',
    raridade: 'Edição Limitada',
    ano: '2002',
    descricao: 'Chuteira em couro de canguru, língua dobrável com elástico clássico e detalhes em borracha.',
    preco: 2950.00,
    imagem: 'https://placehold.co/300x220/141416/e11d48?text=Predator+Mania'
  },
  {
    id: 7,
    nome: 'Camisa Brasil 1998 — Ronaldo #9',
    categoria: 'Esportes',
    raridade: 'Lendário',
    ano: '1998',
    descricao: 'Manto titular Nike da Copa da França com gola verde clássica, tecido original de época.',
    preco: 1290.00,
    imagem: 'https://placehold.co/300x220/141416/22c55e?text=Brasil+1998+%239'
  },
  {
    id: 8,
    nome: 'Camisa Milan 2006/07 — Kaká #22',
    categoria: 'Esportes',
    raridade: 'Raro',
    ano: '2007',
    descricao: 'Uniforme titular Adidas da conquista da Champions League com patch oficial na manga.',
    preco: 980.00,
    imagem: 'https://placehold.co/300x220/141416/ef4444?text=Milan+2007+Kaka'
  },
  {
    id: 9,
    nome: 'Camisa Santos Autografada pelo Pelé',
    categoria: 'Esportes',
    raridade: 'Lendário',
    ano: '2012',
    descricao: 'Peça emoldurada com assinatura certificada (COA) do Rei do Futebol em caneta permanente.',
    preco: 6500.00,
    imagem: 'https://placehold.co/300x220/141416/eab308?text=Autografo+Pele'
  },
  {
    id: 10,
    nome: 'Capacete Miniatura Ayrton Senna 1991',
    categoria: 'Esportes',
    raridade: 'Lendário',
    ano: '1991',
    descricao: 'Réplica escala 1:2 assinada na viseira com certificado de autenticidade e redoma de vidro.',
    preco: 7900.00,
    imagem: 'https://placehold.co/300x220/141416/22c55e?text=Senna+1991+COA'
  },

  // Geek
  {
    id: 11,
    nome: 'LEGO Star Wars Millennium Falcon UCS',
    categoria: 'Geek',
    raridade: 'Edição Limitada',
    ano: '2007',
    descricao: 'Set Ultimate Collector Series (10179) com 5.197 peças, certificado e manual espiral.',
    preco: 5800.00,
    imagem: 'https://placehold.co/300x220/141416/a855f7?text=LEGO+Falcon+UCS'
  },
  {
    id: 12,
    nome: 'LEGO Castelo Black Falcons Fortress',
    categoria: 'Geek',
    raridade: 'Raro',
    ano: '1986',
    descricao: 'Clássico medieval da linha Legoland (6074) completo com minifiguras e bandeiras originais.',
    preco: 1750.00,
    imagem: 'https://placehold.co/300x220/141416/38bdf8?text=LEGO+Castle+1986'
  }
])

const produtosFiltrados = computed(() => {
  return produtos.value.filter(p => {
    const bateCategoria = categoriaSelecionada.value === 'Todos' || p.categoria === categoriaSelecionada.value
    const termo = termoBusca.value.toLowerCase()
    const bateTexto = p.nome.toLowerCase().includes(termo) || p.descricao.toLowerCase().includes(termo) || p.ano.includes(termo)
    return bateCategoria && bateTexto
  })
})

const totalCarrinho = computed(() => {
  return carrinho.value.reduce((soma, item) => soma + item.preco, 0)
})

// Ações de Navegação
function abrirMenuCategorias() {
  menuPerfilAberto.value = false
  menuCategoriasAberto.value = true
}

function selecionarCategoria(cat) {
  categoriaSelecionada.value = cat
  menuCategoriasAberto.value = false
}

function abrirCarrinho() {
  menuPerfilAberto.value = false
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
  carrinhoAberto.value = true // Já abre a gaveta mostrando o item adicionado
}

function removerItem(index) {
  carrinho.value.splice(index, 1)
}

function finalizarReserva() {
  alert(`Reserva confirmada para ${usuario.value.nome} (${usuario.value.email})! Total: R$ ${totalCarrinho.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`)
  carrinho.value = []
  carrinhoAberto.value = false
}

// Autenticação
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

/* Faixa vermelha superior igual à referência */
.top-banner {
  background-color: #e10600;
  color: #ffffff;
  text-align: center;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 7px 12px;
}

/* Navbar principal */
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

/* Badge na bolsa */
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

/* Dropdown de Perfil */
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

/* Barra de Pesquisa Expansível (Imagem 3) */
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

.close-search-btn:hover {
  color: #ffffff;
}

/* Área do Catálogo */
.catalogo-main {
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px 24px;
}

.cabecalho-secao {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
}

.cabecalho-secao h2 {
  font-size: 1.5rem;
  color: #ffffff;
}

.cabecalho-secao p {
  font-size: 0.85rem;
  color: #a1a1aa;
  margin-top: 4px;
}

.btn-limpar-filtro {
  background: #18181b;
  color: #e4e4e7;
  border: 1px solid #3f3f46;
  padding: 7px 14px;
  border-radius: 6px;
  font-size: 0.8rem;
  cursor: pointer;
}

.grid-produtos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
  gap: 22px;
}

.sem-resultados {
  text-align: center;
  color: #a1a1aa;
  padding: 50px 0;
}

/* GAVETAS LATERAIS (DRAWERS) */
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
  border-color: #27272a;
}

/* Gaveta Esquerda (Categorias) */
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

/* Gaveta Direita (Carrinho - Imagem 2) */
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

.btn-continuar:hover {
  border-color: #ffffff;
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
  color: #d9f99d;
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

/* Carrinho com itens */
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
  color: #d9f99d;
  margin-top: 4px;
}

.btn-lixeira {
  background: transparent;
  border: none;
  color: #a1a1aa;
  cursor: pointer;
  padding: 4px;
}

.btn-lixeira:hover {
  color: #e10600;
}

.drawer-footer-dir {
  border-top: 1px solid #27272a;
  padding-top: 16px;
  margin-top: 16px;
}

.subtotal-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 14px;
  font-size: 1rem;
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

/* MODAL CENTRAL DE LOGIN */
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