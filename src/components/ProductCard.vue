<template>
  <div class="card-produto">
    <!-- Caixa da Imagem com fundo preto e selo opcional de desconto -->
    <div class="img-container">
      <span v-if="temDesconto" class="badge-desconto">
        -{{ percentualDesconto }}%
      </span>
      <img :src="produto.imagem" :alt="produto.nome" />
      <span class="tag-ano">{{ produto.categoria }} • {{ produto.ano }}</span>
    </div>

    <!-- Informações do Produto -->
    <div class="info-container">
      <h3 class="titulo">{{ produto.nome }}</h3>

      <!-- Preço com desconto (quando houver precoAntigo) -->
      <p v-if="temDesconto" class="linha-preco">
        De <span class="preco-antigo">R$ {{ formatarPreco(produto.precoAntigo) }}</span>
        por apenas <span class="preco-atual">R$ {{ formatarPreco(produto.preco) }}</span>
      </p>

      <!-- Preço normal (quando NÃO houver desconto) -->
      <p v-else class="linha-preco">
        Por apenas <span class="preco-atual">R$ {{ formatarPreco(produto.preco) }}</span>
      </p>

      <!-- Pílula do PIX com 15% de desconto -->
      <div class="pix-pill" @click="$emit('adicionar', produto)">
        <span>
          Ou <strong>R$ {{ formatarPreco(precoPix) }}</strong> no <strong>PIX</strong> com 15% de desconto
        </span>
        <span class="pix-seta">›</span>
      </div>

      <!-- Botão de Ação -->
      <button class="btn-finalizar-card" @click="$emit('adicionar', produto)">
        Finalizar pedido
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  produto: {
    type: Object,
    required: true
  }
})

defineEmits(['adicionar'])

const temDesconto = computed(() => {
  return props.produto.precoAntigo && props.produto.precoAntigo > props.produto.preco
})

const percentualDesconto = computed(() => {
  if (!temDesconto.value) return 0
  const desc = ((props.produto.precoAntigo - props.produto.preco) / props.produto.precoAntigo) * 100
  return Math.round(desc)
})

const precoPix = computed(() => {
  return props.produto.preco * 0.85
})

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}
</script>

<style scoped>
.card-produto {
  background: transparent;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.2s ease;
}

.card-produto:hover {
  transform: translateY(-4px);
}

/* Área da imagem arredondada e escura */
.img-container {
  position: relative;
  background: #050506;
  border: 1px solid #1f1f23;
  border-radius: 22px;
  height: 240px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  margin-bottom: 14px;
}

.card-produto:hover .img-container {
  border-color: #3f3f46;
}

.badge-desconto {
  position: absolute;
  top: 14px;
  left: 14px;
  background-color: #e10600;
  color: #ffffff;
  font-weight: 800;
  font-size: 0.8rem;
  padding: 5px 12px;
  border-radius: 999px;
  z-index: 2;
}

.img-container img {
  max-width: 100%;
  max-height: 155px;
  object-fit: contain;
  border-radius: 8px;
}

.tag-ano {
  position: absolute;
  bottom: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid #27272a;
  color: #a1a1aa;
  font-size: 0.72rem;
  padding: 3px 10px;
  border-radius: 999px;
}

/* Textos e Preços */
.info-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.titulo {
  font-size: 0.98rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.35;
  min-height: 2.7em;
}

.linha-preco {
  font-size: 0.85rem;
  color: #d4d4d8;
}

.preco-antigo {
  color: #e10600;
  text-decoration: line-through;
  font-weight: 700;
  margin: 0 3px;
}

.preco-atual {
  color: #ffffff;
  font-weight: 700;
}

/* Caixa PIX verde-lima */
.pix-pill {
  background: rgba(190, 242, 100, 0.08);
  border: 1px solid #84cc16;
  border-radius: 999px;
  padding: 8px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.78rem;
  color: #e4e4e7;
  line-height: 1.25;
  transition: background 0.2s;
}

.pix-pill:hover {
  background: rgba(190, 242, 100, 0.16);
}

.pix-pill strong {
  color: #bef264;
}

.pix-seta {
  background: #bef264;
  color: #0b0b0c;
  font-weight: 900;
  width: 20px;
  height: 20px;
  min-width: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
}

/* Botão Finalizar Pedido */
.btn-finalizar-card {
  width: 100%;
  background: transparent;
  border: 1px solid #4d7c0f;
  color: #bef264;
  padding: 11px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-finalizar-card:hover {
  background: #bef264;
  color: #0b0b0c;
  border-color: #bef264;
}
</style>