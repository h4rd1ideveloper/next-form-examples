# Estratégias de Gerenciamento de Formulários em Next.js 15.5.3 com App Router

Este projeto demonstra diferentes abordagens para lidar com formulários em aplicações Next.js modernas, especialmente quando o backend não é exposto diretamente e as chamadas são feitas via API ou Server Actions.

## 📋 Abordagens Implementadas

### 1. `useReducer` com `onChange`
**Vantagens:**
- Controle total do estado do formulário.
- Permite lógica complexa de atualização de estado.
- Fácil de debugar com estado centralizado.

**Desvantagens:**
- Muitos re-renders a cada digitação.
- Pode ser verboso para formulários grandes.
- Mais difícil de integrar com validação externa.

---

### 2. `onBlur`
**Vantagens:**
- Menos re-renders (somente ao sair do campo).
- Captura dados apenas quando o usuário termina de interagir.
- Simples de implementar.

**Desvantagens:**
- Pode perder dados se o usuário não sair do campo.
- Não permite validação em tempo real.
- UX pode ser menos responsiva.

---

### 3. `useRef` com `submit`
**Vantagens:**
- Zero re-renders durante digitação.
- Ideal para formulários simples e rápidos.
- Evita gerenciamento de estado.

**Desvantagens:**
- Sem validação em tempo real.
- Mais difícil de debugar e testar.
- Não funciona bem com formulários dinâmicos.

---

### 4. `react-hook-form` com `Zod`
**Vantagens:**
- Alta performance (poucos re-renders).
- Integração nativa com validação via Zod.
- API simples e poderosa.
- Suporte a formulários dinâmicos e complexos.

**Desvantagens:**
- Curva de aprendizado inicial.
- Pode exigir adaptação de componentes existentes.

---

### 5. `useActionState` com Server Actions
**Vantagens:**
- Evita rotas em `/api`, usando Server Actions diretamente.
- Executa no server-side com segurança.
- Ideal para formulários que interagem com backend não exposto.
- Tipagem forte com TypeScript.

**Desvantagens:**
- Requer Next.js 13+ com App Router.
- Ainda em evolução (algumas limitações).
- Pode ser mais difícil de testar localmente.

---

## 🔍 Medindo Re-renders

Cada exemplo inclui um componente `RenderCounter` que mostra quantas vezes o formulário foi renderizado. Isso ajuda a visualizar o impacto de cada abordagem na performance.
