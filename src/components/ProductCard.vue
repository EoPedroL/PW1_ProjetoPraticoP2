<template>
  <div class="card">
    <div class="card-topo">
      <span class="categoria">{{ produto.categoria }}</span>
      <span :class="['raridade', classeRaridade]">{{ produto.raridade }}</span>
    </div>

    <div class="img-box">
      <img :src="produto.imagem" :alt="produto.nome" />
    </div>

    <div class="info">
      <span class="ano">Edição {{ produto.ano }}</span>
      <h3>{{ produto.nome }}</h3>
      <p class="descricao">{{ produto.descricao }}</p>
    </div>

    <div class="rodape-card">
      <p class="preco">R$ {{ produto.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</p>
      <button @click="$emit('adicionar', produto)">
        + Reservar Item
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

const classeRaridade = computed(() => {
  if (props.produto.raridade === 'Lendário') return 'lendario'
  if (props.produto.raridade === 'Edição Limitada') return 'limitada'
  return 'raro'
})
</script>

<style scoped>
.card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: #a371f7;
  box-shadow: 0 8px 24px rgba(163, 113, 247, 0.15);
}

.card-topo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 0.75rem;
}

.categoria {
  color: #8b949e;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
}

.raridade {
  padding: 3px 8px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.7rem;
}

.lendario {
  background: rgba(240, 136, 62, 0.15);
  color: #f0883e;
  border: 1px solid rgba(240, 136, 62, 0.4);
}

.limitada {
  background: rgba(163, 113, 247, 0.15);
  color: #bc8cff;
  border: 1px solid rgba(163, 113, 247, 0.4);
}

.raro {
  background: rgba(56, 139, 253, 0.15);
  color: #58a6ff;
  border: 1px solid rgba(56, 139, 253, 0.4);
}

.img-box {
  background: #0d1117;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 150px;
  margin-bottom: 14px;
}

.img-box img {
  max-width: 100%;
  max-height: 125px;
  object-fit: contain;
  border-radius: 4px;
}

.ano {
  font-size: 0.75rem;
  color: #7ee787;
  font-weight: 600;
}

h3 {
  font-size: 1.05rem;
  margin: 4px 0 6px;
  color: #f0f6fc;
}

.descricao {
  font-size: 0.85rem;
  color: #8b949e;
  line-height: 1.4;
  margin-bottom: 16px;
}

.rodape-card {
  border-top: 1px solid #21262d;
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.preco {
  font-size: 1.2rem;
  font-weight: 700;
  color: #f0f6fc;
}

button {
  width: 100%;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.9;
}
</style>