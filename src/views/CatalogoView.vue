<template>
  <div class="catalogo-container">
    <header class="topo">
      <div>
        <span class="tag-topo">ACERVO DE COLECIONADOR</span>
        <h1>Relic Vault — Colecionáveis</h1>
        <p class="boas-vindas">Curador logado: <strong>{{ usuario.nome }}</strong></p>
      </div>

      <div class="acoes-topo">
        <button class="btn-carrinho" @click="mostrarCarrinho = !mostrarCarrinho">
          🛒 Reservas ({{ carrinho.length }}) — R$ {{ totalCarrinho.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
        </button>
        <button class="btn-sair" @click="sair">Sair</button>
      </div>
    </header>

    <!-- Painel do Carrinho / Reservas -->
    <section v-if="mostrarCarrinho" class="painel-carrinho">
      <div class="carrinho-header">
        <h2>Itens Reservados ({{ carrinho.length }})</h2>
        <button v-if="carrinho.length > 0" class="btn-limpar" @click="limparCarrinho">
          Limpar tudo
        </button>
      </div>

      <p v-if="carrinho.length === 0" class="carrinho-vazio">
        Nenhuma relíquia reservada ainda. Escolha uma peça no catálogo abaixo.
      </p>

      <ul v-else class="lista-carrinho">
        <li v-for="(item, index) in carrinho" :key="index">
          <span>{{ item.nome }} <small>({{ item.raridade }})</small></span>
          <div class="item-direita">
            <strong>R$ {{ item.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</strong>
            <button class="btn-remover" @click="removerItem(index)">✕</button>
          </div>
        </li>
      </ul>

      <div v-if="carrinho.length > 0" class="carrinho-rodape">
        <span>Total estimado: <strong>R$ {{ totalCarrinho.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</strong></span>
        <button class="btn-finalizar" @click="finalizarReserva">Confirmar Reserva</button>
      </div>
    </section>

    <!-- Controles de Busca e Filtro -->
    <div class="filtros-bar">
      <input
        v-model="termoBusca"
        type="text"
        placeholder="Buscar por item, jogador, console ou ano (ex: Ronaldo, SNES, Pelé, Star Wars)..."
      />

      <div class="categorias">
        <button
          v-for="cat in categorias"
          :key="cat"
          :class="['btn-cat', { ativo: categoriaSelecionada === cat }]"
          @click="categoriaSelecionada = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Grid de Produtos -->
    <p v-if="produtosFiltrados.length === 0" class="sem-resultados">
      Nenhuma peça encontrada com esse filtro.
    </p>

    <div v-else class="grid-produtos">
      <ProductCard
        v-for="item in produtosFiltrados"
        :key="item.id"
        :produto="item"
        @adicionar="adicionarAoCarrinho"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()
const usuario = ref({ nome: 'Colecionador' })
const termoBusca = ref('')
const categoriaSelecionada = ref('Todos')
const carrinho = ref([])
const mostrarCarrinho = ref(false)

const categorias = [
  'Todos',
  'Videogames Antigos',
  'Bolas de Futebol',
  'Chuteiras Raras',
  'Camisas de Time',
  'LEGOs Raros',
  'Autografados'
]

const produtos = ref([
  // 1. Videogames Antigos
  {
    id: 1,
    nome: 'Super Nintendo (SNES) na Caixa',
    categoria: 'Videogames Antigos',
    raridade: 'Lendário',
    ano: '1997',
    descricao: 'Console original completo com berço de isopor, manuais, 1 controle e Super Mario World.',
    preco: 1450.00,
    imagem: 'https://placehold.co/300x220/161b22/bc8cff?text=SNES+1997'
  },
  {
    id: 2,
    nome: 'Nintendo 64 Atomic Purple Translúcido',
    categoria: 'Videogames Antigos',
    raridade: 'Edição Limitada',
    ano: '1998',
    descricao: 'Versão roxa transparente com Expansion Pak instalado e controle analógico original firme.',
    preco: 1320.00,
    imagem: 'https://placehold.co/300x220/161b22/bc8cff?text=N64+Atomic+Purple'
  },

  // 2. Bolas de Futebol Antigas
  {
    id: 3,
    nome: 'Bola Adidas Jabulani — Copa 2010',
    categoria: 'Bolas de Futebol',
    raridade: 'Edição Limitada',
    ano: '2010',
    descricao: 'Official Match Ball da Copa da África do Sul com selo FIFA Approved e caixa original.',
    preco: 2850.00,
    imagem: 'https://placehold.co/300x220/161b22/7ee787?text=Jabulani+2010'
  },
  {
    id: 4,
    nome: 'Bola Adidas Teamgeist — Copa 2006',
    categoria: 'Bolas de Futebol',
    raridade: 'Lendário',
    ano: '2006',
    descricao: 'Modelo oficial da Copa da Alemanha com painéis termossoldados e acabamento dourado.',
    preco: 2100.00,
    imagem: 'https://placehold.co/300x220/161b22/f0883e?text=Teamgeist+2006'
  },

  // 3. Chuteiras Antigas / Raras
  {
    id: 5,
    nome: 'Nike Mercurial Vapor R9 Cromada',
    categoria: 'Chuteiras Raras',
    raridade: 'Lendário',
    ano: '2002',
    descricao: 'Edição icônica usada por Ronaldo Fenômeno na Copa de 2002, travas SG e sacola original.',
    preco: 3400.00,
    imagem: 'https://placehold.co/300x220/161b22/f0883e?text=Mercurial+R9+2002'
  },
  {
    id: 6,
    nome: 'Adidas Predator Mania Champagne',
    categoria: 'Chuteiras Raras',
    raridade: 'Edição Limitada',
    ano: '2002',
    descricao: 'Couro de canguru, língua dobrável com elástico clássico e elementos de borracha no peito do pé.',
    preco: 2950.00,
    imagem: 'https://placehold.co/300x220/161b22/58a6ff?text=Predator+Mania'
  },

  // 4. Camisas de Time Antigas / Raras
  {
    id: 7,
    nome: 'Camisa Brasil 1998 — Ronaldo #9',
    categoria: 'Camisas de Time',
    raridade: 'Lendário',
    ano: '1998',
    descricao: 'Manto titular Nike da Copa da França com gola verde clássica, tecido original de época.',
    preco: 1290.00,
    imagem: 'https://placehold.co/300x220/161b22/7ee787?text=Brasil+1998+%239'
  },
  {
    id: 8,
    nome: 'Camisa Milan 2006/07 — Kaká #22',
    categoria: 'Camisas de Time',
    raridade: 'Raro',
    ano: '2007',
    descricao: 'Uniforme titular Adidas da conquista da Champions League com patch oficial na manga.',
    preco: 980.00,
    imagem: 'https://placehold.co/300x220/161b22/f0883e?text=Milan+2007+Kaka'
  },

  // 5. LEGOs Antigos / Raros
  {
    id: 9,
    nome: 'LEGO Star Wars Millennium Falcon UCS',
    categoria: 'LEGOs Raros',
    raridade: 'Edição Limitada',
    ano: '2007',
    descricao: 'Set Ultimate Collector Series (10179) com 5.197 peças, certificado e manual espiral.',
    preco: 5800.00,
    imagem: 'https://placehold.co/300x220/161b22/bc8cff?text=LEGO+Falcon+UCS'
  },
  {
    id: 10,
    nome: 'LEGO Castelo Black Falcons Fortress',
    categoria: 'LEGOs Raros',
    raridade: 'Raro',
    ano: '1986',
    descricao: 'Clássico medieval da linha Legoland (6074) completo com minifiguras e bandeiras originais.',
    preco: 1750.00,
    imagem: 'https://placehold.co/300x220/161b22/58a6ff?text=LEGO+Castle+1986'
  },

  // 6. Itens Autografados por Famosos
  {
    id: 11,
    nome: 'Camisa Santos Autografada pelo Pelé',
    categoria: 'Autografados',
    raridade: 'Lendário',
    ano: '2012',
    descricao: 'Peça emoldurada com assinatura certificada (COA) do Rei do Futebol em caneta permanente.',
    preco: 6500.00,
    imagem: 'https://placehold.co/300x220/161b22/f0883e?text=Autografo+Pele'
  },
  {
    id: 12,
    nome: 'Capacete Miniatura Ayrton Senna 1991',
    categoria: 'Autografados',
    raridade: 'Lendário',
    ano: '1991',
    descricao: 'Réplica escala 1:2 assinada na viseira com certificado de autenticidade e redoma de vidro.',
    preco: 7900.00,
    imagem: 'https://placehold.co/300x220/161b22/7ee787?text=Senna+1991+COA'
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

function adicionarAoCarrinho(produto) {
  carrinho.value.push(produto)
}

function removerItem(index) {
  carrinho.value.splice(index, 1)
}

function limparCarrinho() {
  carrinho.value = []
}

function finalizarReserva() {
  alert(`Reserva confirmada para ${usuario.value.nome}! Total: R$ ${totalCarrinho.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`)
  carrinho.value = []
  mostrarCarrinho.value = false
}

onMounted(() => {
  const dados = localStorage.getItem('usuarioLogado')
  if (dados) {
    usuario.value = JSON.parse(dados)
  }
})

function sair() {
  localStorage.removeItem('usuarioLogado')
  router.push('/login')
}
</script>

<style scoped>
.catalogo-container {
  max-width: 1120px;
  margin: 0 auto;
}

.topo {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background: #161b22;
  border: 1px solid #30363d;
  padding: 20px 24px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.tag-topo {
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #bc8cff;
}

.topo h1 {
  font-size: 1.5rem;
  color: #f0f6fc;
  margin: 2px 0;
}

.boas-vindas {
  font-size: 0.9rem;
  color: #8b949e;
}

.acoes-topo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-carrinho {
  background: #21262d;
  color: #f0f6fc;
  border: 1px solid #30363d;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.btn-carrinho:hover {
  border-color: #a371f7;
}

.btn-sair {
  background: rgba(248, 81, 73, 0.15);
  color: #f85149;
  border: 1px solid rgba(248, 81, 73, 0.4);
  padding: 10px 14px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.btn-sair:hover {
  background: #f85149;
  color: white;
}

.painel-carrinho {
  background: #161b22;
  border: 1px solid #a371f7;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
}

.carrinho-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.carrinho-header h2 {
  font-size: 1.1rem;
}

.btn-limpar {
  background: transparent;
  color: #8b949e;
  border: 1px solid #30363d;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
}

.carrinho-vazio {
  color: #8b949e;
  font-size: 0.9rem;
}

.lista-carrinho {
  list-style: none;
  margin-bottom: 16px;
}

.lista-carrinho li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #21262d;
  font-size: 0.9rem;
}

.lista-carrinho small {
  color: #bc8cff;
}

.item-direita {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-remover {
  background: transparent;
  border: none;
  color: #f85149;
  cursor: pointer;
  font-weight: bold;
}

.carrinho-rodape {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
}

.btn-finalizar {
  background: #238636;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
}

.filtros-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.filtros-bar input {
  width: 100%;
  padding: 12px 16px;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  color: #f0f6fc;
  font-size: 0.95rem;
}

.filtros-bar input:focus {
  outline: none;
  border-color: #a371f7;
}

.categorias {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.btn-cat {
  background: #161b22;
  color: #8b949e;
  border: 1px solid #30363d;
  padding: 7px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-cat.ativo,
.btn-cat:hover {
  background: rgba(163, 113, 247, 0.2);
  color: #f0f6fc;
  border-color: #a371f7;
}

.sem-resultados {
  text-align: center;
  color: #8b949e;
  padding: 40px 0;
}

.grid-produtos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
</style>