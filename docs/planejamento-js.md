# Planejamento JavaScript

## 1. Identificação

- **Aplicação:** PalcoLivre
- **Data da última atualização:** 09/12/2026
- **Responsável:** Renan (renancardoso09-maker)
- **Tecnologia:** JavaScript puro (Vanilla JS)

## 2. Tabela de planejamento

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
| --- | --- | --- | --- | --- | --- |
| RF02 | Clicar em um assento disponível ou selecionado | Botões dos assentos | Identificar o assento e alternar entre disponível e selecionado. Atualizar sua aparência e o resumo. | `addEventListener`, `classList`, condicionais, `querySelectorAll` | Renan |
| RF03 | Clicar em um assento ocupado | Botões dos assentos | Impedir a seleção e a alteração de estado dos assentos ocupados ou indisponíveis. | Condicionais, `classList.contains`, `disabled` | Renan |
| RF04 | Selecionar ou desmarcar um assento | Contador e lista de assentos | Contar os assentos selecionados e atualizar o contador e a lista de códigos. | `querySelectorAll`, `length`, `dataset`, `textContent` | Renan |
| RF05 | Alterar a seleção | Elemento de exibição do valor total | Multiplicar a quantidade de assentos selecionados pelo preço unitário a ser definido pela equipe e atualizar o total. | Variáveis, operadores aritméticos, `Intl.NumberFormat`, `textContent` | Renan |
| RF06 | Clicar em confirmar reserva | Botão de confirmação e assentos selecionados | Verificar se há seleção. Tornar os assentos selecionados ocupados e impedir novas seleções desses lugares. Atualizar o resumo. Se não houver seleção, informar o usuário. | `addEventListener`, condicionais, `forEach`, `classList`, `disabled` | Renan |
| RF07 | Clicar em limpar seleção | Botão de limpeza e assentos selecionados | Retornar os assentos selecionados ao estado disponível, preservando os ocupados. Zerar contador e total e esvaziar a lista. | `addEventListener`, `querySelectorAll`, `forEach`, `classList` | Renan |

## 3. Regras de funcionamento

- O mapa terá 30 assentos, distribuídos em três fileiras de dez lugares.
- Os assentos serão identificados de A1 a C10.
- Disponível: verde.
- Selecionado: azul.
- Ocupado: vermelho.
- Assentos ocupados não poderão ser selecionados.
- O resumo será atualizado sempre que houver alteração na seleção.
- O preço unitário será definido pela equipe antes da implementação do RF05.
- A reserva será simulada no navegador, sem banco de dados ou servidor.

## 4. Organização prevista do JavaScript

As responsabilidades serão distribuídas entre funções para facilitar a manutenção e os testes.

| Função prevista | Responsabilidade |
| --- | --- |
| `alternarAssento()` | Selecionar ou desmarcar um assento disponível. |
| `atualizarResumo()` | Atualizar a quantidade, a lista de assentos e o valor total. |
| `confirmarReserva()` | Validar e confirmar a reserva. |
| `limparSelecao()` | Remover todas as seleções não confirmadas. |

## 5. Revisões

| Data | Requisito | Mudança | Motivo |
| --- | --- | --- | --- |
| 09/12/2026 | RF02 a RF07 | Criação do planejamento inicial | Definir a lógica antes da implementação. |
