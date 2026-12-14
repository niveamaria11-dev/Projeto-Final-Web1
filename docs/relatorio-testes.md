# Relatório de validação e testes

- **Aplicação:** PalcoLivre
- **Data da última atualização:** 14/12/2026
- **Responsável pelo relatório:** Mayrllon (Mayrllon14)

## 1. Registro dos testes da equipe

| ID | RF | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T01 | RF01 | 12/12/2026 | Abrir a página e conferir os assentos e suas identificações. | 30 assentos identificados individualmente, de A1 a C10, sem repetição. | 30 assentos, de A1 a C10, todos com identificação diferente. | Aprovado | Mayrllon |
| T02 | RF02 | 12/12/2026 | Clicar em um assento disponível. | O assento fica selecionado (azul). | O assento ficou azul. | Aprovado | Mayrllon |
| T03 | RF02 | 14/12/2026 | Clicar novamente no assento selecionado. | O assento volta a disponível (verde). | O assento voltou a verde. | Aprovado | Mayrllon |
| T04 | RF03 | 13/12/2026 | Clicar em um assento já ocupado. | O site não aceita o clique e não permite selecionar o assento. | O site não aceitou o clique e não foi possível selecionar o assento. | Aprovado | Mayrllon |
| T05 | RF04 | 13/12/2026 | Selecionar alguns assentos e observar o contador e a lista. | O contador mostra a quantidade selecionada e a lista mostra os códigos escolhidos. | Contador e lista corresponderam aos assentos selecionados. | Aprovado | Mayrllon |
| T06 | RF05 e RF06 | 14/12/2026 | Clicar em um assento disponível e, em seguida, no botão "Confirmar reserva". | O assento é reservado, o valor é adicionado normalmente e o assento passa a ocupado. | O assento foi reservado, o valor foi adicionado normalmente e o assento passou a ocupado. | Aprovado | Mayrllon |
| T07 | RF07 | 14/12/2026 | Selecionar alguns assentos e clicar em "Limpar seleção". | Os assentos selecionados voltam a disponíveis, os ocupados são mantidos e o resumo zera. | Seleção removida, ocupados mantidos e resumo zerado. | Aprovado | Mayrllon |
| T08 | RF02 | 14/12/2026 | **Teste de limite:** clicar várias vezes seguidas no mesmo assento. | O estado final do assento, o contador e o total ficam coerentes com o número de cliques. | Estado final, contador e total coerentes. | Aprovado | Mayrllon |
| T09 | RF02 a RF06 | 14/12/2026 | **Sequência de ações:** selecionar todos os assentos livres, confirmar a reserva, clicar novamente nos assentos e confirmar sem seleção. | Os assentos ficam ocupados, os cliques posteriores não têm efeito e a confirmação sem seleção informa o usuário. | Assentos ocupados, cliques sem efeito e mensagem pedindo a seleção de um assento. | Aprovado | Mayrllon |
| T10 | RF06 | 14/12/2026 | Após confirmar a reserva de um assento, tentar voltar atrás na reserva. | Ser possível desfazer a reserva confirmada. | Não é possível voltar atrás na reserva depois de confirmada. | Decidido como aprovado | Mayrllon |

**Resumo:** 10 testes, 9 aprovados e 1 decidido como aprovado (T10).

## 2. Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
| --- | --- | --- | --- | --- |
| T10 | Ao confirmar a reserva de um assento, não é possível cancelá-la. | A aplicação não possui função de cancelamento: o RF06 do DRI prevê apenas confirmar a reserva e tornar os assentos indisponíveis. | Não corrigido. A equipe decidiu manter o comportamento atual, pois o cancelamento não é um requisito do DRI. | Não se aplica |

## 3. Reexecução dos testes

Como nenhuma correção foi realizada no código, não houve reexecução de testes. O problema registrado em T10 permanece como limitação conhecida da aplicação.

## 4. Conclusão da equipe

**Quais foram as principais dificuldades encontradas?** <br>
> As principais dificuldades da equipe foram, principalmente, o tempo curto em meio aos demais trabalhos e o diálogo entre a equipe.

**Quais problemas foram identificados e corrigidos?** <br>
> Foi identificado um problema (T10): depois de confirmada, a reserva não pode ser cancelada. Ele não foi corrigido, por não fazer parte dos requisitos do DRI. Nos demais testes, incluindo os de situações-limite, a aplicação se comportou como esperado.

**Existem funcionalidades com limitações ou ainda não completamente implementadas?** <br>
> O site funciona normalmente e atende ao que se propõe.

**O que a equipe aprendeu durante a construção e validação da aplicação?** <br>
> A nossa equipe aprendeu a construir um site funcional, útil e bem estilizado nas três linguagens, além do trabalho em equipe e superação de dificuldades sobre o projeto.
