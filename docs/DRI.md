# Documento de Requisitos Iniciais (DRI)
## 1. Identificação

* **Nome da aplicação:** PalcoLivre
* **Contexto escolhido:** Seleção e reserva de lugares em um teatro
* **Data de criação:** 04/12/2026
* **Data da última atualização:** 04/12/2026
## Integrantes e responsabilidades

| Integrante | GitHub | Responsabilidade |
| --- | --- | --- |
| Renan | [renancardoso09-maker](https://github.com/renancardoso09-maker) | Planejamento e implementação das funcionalidades JavaScript |
| Nívea | [niveamaria11-dev](https://github.com/niveamaria11-dev) | Interface CSS e elaboração do wireframe |
| Saulo | [Saulo-AS](https://github.com/Saulo-AS) | Estrutura HTML e elaboração do Documento de Requisitos Iniciais (DRI) |
| Mayrllon | [Mayrllon14](https://github.com/Mayrllon14) | Validação, testes e elaboração do relatório de testes |

## 2. Descrição da aplicação
PalcoLivre é uma aplicação web desenvolvida como trabalho final da disciplina de Desenvolvimento WEB I (IFCE Campus Maranguape), com o objetivo de simular o sistema de escolha e reserva de assentos para espetáculos em um teatro.

A aplicação é direcionada para o público geral que deseja escolher seus lugares de forma prática antes de assistir a uma peça ou apresentação artística. Na tela principal, o usuário poderá ver a disposição dos assentos em relação ao palco, verá quais lugares estão ocupados e quais estão disponíveis e poderá selecionar os assentos desejados ou desmarcá-los, acompanhando um resumo da suas escolhas e confirmar a reserva.

## 3. Requisitos funcionais (RF)

| Código | Descrição do Requisito Funcional | Tipo |
| :--- | :--- | :--- |
| **RF01** | Apresentar um mapa de lugares identificados individualmente na interface do teatro. | Obrigatório |
| **RF02** | Permitir ao usuário selecionar e desmarcar lugares disponíveis por meio de cliques. | Obrigatório |
| **RF03** | Impedir a seleção de lugares que estejam previamente ocupados ou indisponíveis. | Obrigatório |
| **RF04** | Exibir em tempo reala quantidade de assentos selecionados. | Adicional (JavaScript) |
| **RF05** | Calcular e atualizar automáticamente o valor total da reserva. | Adicional (JavaScript) |
| **RF06** | Permitir confirmar a reserva, tornando os assentos selecionados indisponíveis. | Adicional (JavaScript) |
| **RF07** | Permitir limpar toda a seleção de assentos antes da reserva. | Adicional (JavaScript) |

## 4. Requisitos técnicos (RT)

| Código | Descrição do Requisito Técnico | Tipo |
| :--- | :--- | :--- |
| **RT01** | Utilizar tags HTML semânticas para estruturação correta e acessível da página. | Obrigatório |
| **RT02** | Utilizar o modelo de layout Flexbox no CSS para a organização e alinhamento do mapa de assentos. | Obrigatório |
| **RT03** | Implementar a lógica de interatividade e comportamento utilizando exclusivamente JavaScript puro (Vanilla JS). | Obrigatório |

## 5. Decisões iniciais da equipe

* **Quantidade total de lugares:** 30 lugares
* **Identificação individual dos lugares:** Cada lugar irá receber uma letra de A - C identificando sua fileira e um número de 1 - 10.
* **Organização visual do mapa:** Representação gráfica do palco no topo da tela e fileiras horizontais centralizadas abaixo dele utilizando CSS Flexbox
* **Diferenciação visual dos estados:**
  * **Disponível:** Verde
  * **Selecionado:** Azul
  * **Ocupado:** Vermelho
* **Informações exibidas na tela:** Legenda dos estados, contador de assentos selecionados, lista dos códigos escolhidos, valor total da reserva e botões para confirmar ou limpar seleção

## 6. Histórico de alterações

| Versão | Data | Descrição da alteração | Autor(es) |
| :--- | :--- | :--- | :--- |
| 1.0 | 04/12/2026 | Criação inicial do Documento de Requisitos Iniciais (DRI). | Saulo (com revisão da equipe) |

