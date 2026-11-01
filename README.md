# 🚲 VELOCUSTOM — Oficina Interativa & SaaS de Bikes Personalizadas

O **VELOCUSTOM** é uma plataforma web interativa (**Point & Click**) para configuração, personalização e comercialização de bicicletas sob medida — inspirada na experiência visual e sonora das oficinas de customização de jogos como *GTA V (Los Santos Customs)*.

O projeto combina uma **Oficina Interativa em Tempo Real**, **Garagem Pessoal com Ficha Técnica Completa** e um **Painel Administrativo** com **Gestão de Inventário de Peças** e **Central de Pedidos / Chamados (Ordens de Serviço)**.

---

## ✨ O que o Projeto Faz (Funcionalidades)

### 1. Seleção Guiada de Categoria ("Customize sua Bike")
Ao clicar em **Customize sua Bike**, o usuário responde qual plataforma base deseja montar:
- **Bike de Estrada (Speed / Aero)**: geometria agressiva, quadro esculpido aerodinâmico, guidão drop e pneus de baixa resistência ao rolamento.
- **Bike p/ Ir pro Trabalho (Urbana / Commuter)**: geometria ergonômica e confortável, guidão flat/urbano, pneus antifuro com faixa refletiva e opção de kit urbano (para-lamas, bagageiro e farol).
- **Gravel (All-Road / Aventura)**: versatilidade entre asfalto e terra, pneus cravudos largos, guidão flare e suporte para bolsas de *bikepacking*.

---

### 2. Oficina Interativa (4 Modelos Pré-Feitos + Edição na Mesma Oficina)
Dentro da oficina com cenário de garagem mecânica estilizado:
- **Navegação entre 4 Modelos Pré-Montados (`❮` e `❯`)**:
  Cada categoria conta com 4 configurações prontas:
  1. **Equilibrado (Meio Termo)**
  2. **Mais Leve (Superleggera)**
  3. **Mais Barato (Custo-Benefício)**
  4. **Mais Confortável (Endurance / Ergonomia)**
- **Modo Editar Modelo (Reaproveitando a Mesma Oficina)**:
  Ao clicar em **🔧 Editar Modelo**, a mesma oficina libera a customização completa sobre o modelo escolhido:
  - **Calibragem Rápida por Prioridades**: ajuste em tempo real de **Peso**, **Preço**, **Conforto** e **Manutenção**, recalculando automaticamente a melhor combinação de peças do catálogo.
  - **Customização Point & Click Peça por Peça**: clique diretamente sobre qualquer parte da bicicleta (ou nos botões rápidos) para trocar equipamentos, marcas e cores de:
    - Quadro & Garfo (pintura principal + cor dos decalques)
    - Rodas & Aros (perfil baixo em alumínio, carbono aero 55mm, tri-spoke 3 pás ou gravel reforçada)
    - Pneus (slick, tanwall bege, cravudo gravel ou urbano antifuro refletivo)
    - Guidão & Cockpit (drop aero, flare gravel, flat urbano ou bullhorn)
    - Selim & Canote (carbon racing, gel anatômico ou couro clássico com rebites)
    - Transmissão & Freios (Shimano 105 2x12, SRAM Rival eTap AXS 1x12 ou Shimano CUES Urbano)
    - Acessórios & Kits (visual limpo, garrafas + GPS, kit urbano commuter ou bolsas bikepacking)
  - **Atualizar Modelo Base ou Salvar na Garagem**: permite atualizar o próprio preset do modelo ou salvar a criação na Garagem e gerar um pedido.

---

### 3. Câmera Interativa: Giro 180° e Zoom com o Mouse
- **Girar Bike em 180° (`0°` a `180°`)**: botão dedicado (ou tecla `R`) e controle deslizante contínuo que alterna entre a visualização do **Lado Direito (Transmissão: coroa, corrente, cassete e câmbio)** e do **Lado Esquerdo (Freios a Disco: rotores e pinças)**.
- **Zoom & Pan**: aproximação suave com a roda do mouse (`scroll`) focada no cursor, arraste livre do palco (`pan`) e foco automático na peça selecionada.

---

### 4. Aba da Garagem (`Minha Garagem`)
- Armazena todas as bicicletas montadas pelo usuário (`localStorage`).
- **Inspeção de Ficha Técnica Completa**: ao clicar em qualquer bike salva na Garagem, abre o painel detalhado de **Especificações da Bike** na própria tela da Garagem (sem redirecionar de volta para a oficina), exibindo:
  - Visualização da bike com giro 180°
  - Peso total em `kg`, valor total em `R$` e barras de performance
  - Especificações técnicas individuais das **7 peças instaladas** (SKU, fabricante, material, peso em gramas, cor e notas de manutenção)
  - Botão para **Enviar Pedido / Abrir Chamado** diretamente para o Admin.

---

### 5. Painel Admin (Duas Abas de Gestão)

#### 📦 Aba 1: Inventário de Peças
- Visão geral com KPIs de **Peças Cadastradas**, **Unidades em Estoque**, **Marcas Parceiras** e **Ticket Médio por Peça**.
- Filtro por categoria e busca textual por nome, fabricante, código SKU ou material.
- Ao clicar em qualquer peça, exibe a **Ficha de Especificações Técnicas** completa ao lado.
- Modal para **Cadastrar Nova Peça** diretamente no catálogo da oficina.

#### 📋 Aba 2: Pedidos & Vendas (Chamados / Ordens de Serviço)
- **Painel de Vendas ("Quanto Vendeu")**:
  - **Faturamento Total de Pedidos**: soma em `R$` de todas as vendas e ticket médio por bike.
  - **Faturamento Concluído (Feitos)**: receita total dos pedidos já finalizados.
  - **Chamados em Aberto (Fila da Oficina)** vs. **Chamados Encerrados (`Feito`)**.
- **Sistema de Chamados (Ordens de Serviço `#OS`)**:
  - Cada pedido funciona como um **chamado de montagem** com cliente, data de abertura, modelo da bike, peso, valor da venda e checklist das 7 peças personalizadas.
  - Botão **"✓ Marcar como Feito (Encerrar Pedido)"**: conclui a Ordem de Serviço, registra o horário de encerramento e encerra o chamado.

---

## 🚀 Próximos Passos (Roadmap de Engenharia de Dados / Vertical SaaS)

- **Pipeline de Catálogo & Preços (Medallion Architecture — Bronze / Silver / Gold)**: ingestão automatizada de preços, disponibilidade de estoque e pesos reais de fornecedores de peças.
- **Clickstream & Telemetria de Customização**: rastreamento de eventos de interação na oficina para análise de conversão, elasticidade de preço e combinações de peças mais desejadas.
- **Motor Analítico de Compatibilidade e TCO (*Total Cost of Ownership*)**: cálculo de custo por grama reduzida (`R$/g`) e estimativa de custo de manutenção por quilômetro rodado.

---

## 🛠️ Como Executar Localmente

O projeto utiliza HTML5, CSS3 e JavaScript puro (Vanilla ES6+) com renderização vetorial paramétrica (SVG) em tempo real e Web Audio API — sem necessidade de instalação de dependências externas:

1. Clone o repositório:
   ```bash
   git clone https://github.com/ErikCostaSouza/custom_bike.git
   ```
2. Abra o arquivo `index.html` diretamente no navegador (ou utilize uma extensão como *Live Server* no VS Code).

---

## 📁 Estrutura de Arquivos

- `index.html` — Estrutura das telas (Início, Quiz de Tipo, Oficina Interativa, Minha Garagem e Painel Admin com abas de Inventário e Pedidos/Chamados).
- `styles.css` — Estilização completa da interface, cenário de oficina mecânica com blur, cards de chamados, garagem e animações.
- `app.js` — Motor gráfico SVG paramétrico da bike, solver de prioridades (*Peso, Preço, Conforto e Manutenção*), controle de câmera 180°/zoom, persistência de Garagem, Inventário e gestão de Chamados/Pedidos.
