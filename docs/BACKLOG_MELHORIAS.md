# 📝 Backlog de Melhorias & Ideias — VELOCUSTOM SaaS

> **Como usar este arquivo:** Use este documento como o seu caderno central de produto e engenharia. Sempre que tiver uma ideia de melhoria visual, regra de negócio do SaaS ou experimento com AWS/LocalStack, anote abaixo! Nas próximas sessões, basta pedir: *"Implemente os itens marcados com `[x]` ou os itens do topo do `docs/BACKLOG_MELHORIAS.md`"*.

---

## ✍️ 1. Minhas Anotações Rápidas (Escreva suas ideias aqui)

> *Dica: Pode escrever de forma livre abaixo. O agente vai ler esta seção e transformar em código ou tarefas técnicas quando você pedir.*

- [x] **Ideia 1:** *(Colocar no background da oficina um lugar pessoas anuciarem como propagand, tipo um poster virutal na parede da ofcina)* — **Concluído:** `#workshop-ad-poster` iluminado na parede da oficina com rotação automática (12s), modal `#ad-poster-modal` e publicação de anúncios customizados por oficina (`tenantId`) exclusiva para `admin`.
- [x] **Ideia 2:** *(Deverá , na oficina um mecanico para dar dicas a aparecencia dele é uma misutra de ser humano com robo, nome dele é osvaldo)* — **Concluído:** Assistente **Osvaldo** (`#osvaldo-assistant` + sprite HD RGBA `assets/sprites/characters/osvaldo.png`) com 32 dicas contextuais das 8 etapas, diagnóstico da bike (`🤖 Analisar Minha Bike`) e alertas automáticos de estoque zero e geometria Quadro × Garfo.
- [x] **Ideia 3:** *(Na edição tirar a parte de cores, vamos deixar na mesma cor qua foi cadastrado no aoriginal )* — **Concluído:** Seletores de repintura removidos da Oficina; todos os componentes exibem acabamento original de fábrica.

- [ ] **Ideia 4:** *(Escreva aqui...)*
- [ ] **Ideia 4:** *(Escreva aqui...)*
- [ ] **Ideia 4:** *(Escreva aqui...)*

---

## 🎨 2. Melhorias de Interface & Oficina Interativa (Frontend / UX)

| Prioridade | Status | Melhoria Desejada | Observações / Detalhes |
| :--- | :--- | :--- | :--- |
| 🔥 Alta | `[x]` | Separar modo **Cliente** vs. **Operador** vs. **Admin da Oficina** | **Concluído:** Caixa suspensa (`#saas-role-select`) na barra global permitindo alternar entre **Cliente**, **Operador** e **Admin** com permissões específicas por perfil. |
| ⚡ Média | `[ ]` | Exportar Orçamento / Ficha Técnica em PDF ou Link compartilhável | Gerar um link único da bike salva no S3 para o cliente mandar no WhatsApp da oficina. |
| ⚡ Média | `[x]` | Alerta visual de **Peça Sem Estoque** na Oficina | **Concluído:** Se o estoque (`stock`) de uma peça chega a `0`, exibe banner de alerta na oficina, destaque vermelho na categoria e tag *"🚨 SEM ESTOQUE / SOB ENCOMENDA"* na peça. |
| 💡 Baixa | `[ ]` | Mais categorias ou estilos visuais no SVG da Bike | Ex: pedais, suporte de caramanhola colorido, adesivos personalizados no aro. |

---

## 🏪 3. Funcionalidades de Negócio (SaaS Multi-Tenant & Admin)

| Prioridade | Status | Melhoria Desejada | Observações / Detalhes |
| :--- | :--- | :--- | :--- |
| 🔥 Alta | `[x]` | Edição de Preço e Estoque no Inventário Admin | **Concluído:** Painel rápido na gaveta de detalhes do item no Inventário Admin permitindo editar Preço (`R$`, exclusivo p/ Admin) e Estoque (`unid.`, liberado p/ Admin e Operador) com sincronização no DynamoDB. |
| 🔥 Alta | `[ ]` | Personalização da Oficina (White-Label) | Permitir que cada oficina (`tenant`) escolha sua cor tema, logotipo e WhatsApp de contato. |
| ⚡ Média | `[ ]` | Status intermediários no Chamado (`#OS`) | Além de `aberto` e `feito`, ter `aguardando_pecas` e `em_montagem`. |
| 💡 Baixa | `[ ]` | Cálculo de Margem de Lucro no Admin | Cadastrar "Preço de Custo" vs "Preço de Venda" para mostrar o lucro líquido da oficina no painel. |

---

## ☁️ 4. Cloud, Docker, LocalStack, Terraform & Dados

| Prioridade | Status | Melhoria Desejada | Observações / Detalhes |
| :--- | :--- | :--- | :--- |
| 🔥 Alta | `[ ]` | Testar ciclo completo no LocalStack via Docker | Subir containers, testar criação de pedidos via SQS + Lambda Worker e inspecionar DynamoDB/S3. |
| ⚡ Média | `[ ]` | Notificação de Novo Pedido via **Amazon SNS / SES** | Quando o cliente fechar um pedido, disparar um e-mail/notificação simulado no LocalStack para o dono da oficina. |
| ⚡ Média | `[ ]` | Pipeline de Clickstream / Telemetria no S3 | Gravar eventos de quais peças os usuários mais clicam na oficina dentro de um bucket S3 (`bronze/clickstream/`). |
| 💡 Baixa | `[ ]` | CI/CD com GitHub Actions | Validar sintaxe Python/JS e `terraform validate` automaticamente a cada `git push`. |

---

## 🐛 5. Bugs ou Ajustes Pontuais Encontrados

- [x] **No detalhe do item (Inventário Admin), tirar a opção `"🔧 Equipar esta Peça na Oficina Agora →"`** — *Corrigido: botão removido da gaveta lateral do Admin (`renderAdminSpecDrawer`) e substituído pelo painel de edição de Preço e Estoque.*
- [ ] *(Anote aqui qualquer outro comportamento estranho que encontrar durante os testes)*
