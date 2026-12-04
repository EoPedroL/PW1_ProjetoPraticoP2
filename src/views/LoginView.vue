<template>
  <div class="login-container">
    <div class="login-card">
      <div class="badge">RELIC VAULT</div>
      <h1>Cofre do Colecionador</h1>
      <p class="subtitulo">Acesse o catálogo exclusivo de peças raras</p>

      <form @submit.prevent="fazerLogin">
        <div class="campo">
          <label>E-mail de Acesso</label>
          <input v-model="email" type="email" placeholder="admin@teste.com" required />
        </div>

        <div class="campo">
          <label>Chave / Senha</label>
          <input v-model="senha" type="password" placeholder="123456" required />
        </div>

        <p v-if="erro" class="mensagem-erro">{{ erro }}</p>

        <button type="submit" :disabled="carregando">
          {{ carregando ? 'Autenticando...' : 'Desbloquear Catálogo' }}
        </button>
      </form>

      <div class="dica-teste" @click="preencherTeste" title="Clique para preencher">
        Credencial demo: <strong>admin@teste.com</strong> / <strong>123456</strong>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const senha = ref('')
const erro = ref('')
const carregando = ref(false)

const usuarioValido = {
  email: 'admin@teste.com',
  senha: '123456',
  nome: 'Curador Admin'
}

function preencherTeste() {
  email.value = usuarioValido.email
  senha.value = usuarioValido.senha
}

function fazerLogin() {
  erro.value = ''
  carregando.value = true

  if (email.value === usuarioValido.email && senha.value === usuarioValido.senha) {
    localStorage.setItem('usuarioLogado', JSON.stringify({
      nome: usuarioValido.nome,
      email: usuarioValido.email
    }))
    router.push('/catalogo')
  } else {
    erro.value = 'Credenciais inválidas. Verifique e tente novamente.'
    carregando.value = false
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 85vh;
}

.login-card {
  background: #161b22;
  border: 1px solid #30363d;
  padding: 36px 30px;
  border-radius: 14px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  width: 100%;
  max-width: 400px;
}

.badge {
  display: inline-block;
  background: rgba(163, 113, 247, 0.15);
  color: #bc8cff;
  border: 1px solid rgba(163, 113, 247, 0.4);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  padding: 4px 10px;
  border-radius: 6px;
  margin-bottom: 12px;
}

h1 {
  font-size: 1.6rem;
  color: #f0f6fc;
  margin-bottom: 6px;
}

.subtitulo {
  color: #8b949e;
  font-size: 0.9rem;
  margin-bottom: 24px;
}

.campo {
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
}

.campo label {
  margin-bottom: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #c9d1d9;
}

.campo input {
  padding: 11px 12px;
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 6px;
  color: #f0f6fc;
  font-size: 0.95rem;
}

.campo input:focus {
  outline: none;
  border-color: #a371f7;
}

.mensagem-erro {
  color: #f85149;
  background: rgba(248, 81, 73, 0.1);
  border: 1px solid rgba(248, 81, 73, 0.3);
  padding: 8px 10px;
  border-radius: 6px;
  margin-bottom: 16px;
  font-size: 0.85rem;
}

button {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
}

button:hover {
  opacity: 0.92;
}

.dica-teste {
  margin-top: 20px;
  padding-top: 14px;
  border-top: 1px solid #21262d;
  text-align: center;
  font-size: 0.8rem;
  color: #8b949e;
  cursor: pointer;
}

.dica-teste:hover {
  color: #bc8cff;
}
</style>