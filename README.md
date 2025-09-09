# Pair Programming - Teste 1

Queremos implementar um sistema que processa eventos do sistema de gamificação da Árvore. Nele cada usuário tem uma "
conta" com uma quantidade de “moedas”.

Eventos podem ser recebidos para adicionar novos valores (**amount_received**) ou usar valores existentes nessa conta (*
*amount_requested**).

Implemente um sistema que receba via *stdin* eventos no formato abaixo e que pra cada evento recebido retorne o
resultado no *stdout*.

```bash
{"event": "amount_received", "user_id": 123, "amount": 110}
{"event": "amount_requested", "user_id": 321, "amount": 10}
```

Se a operação foi bem sucedida o resultado deve conter os dados da conta do usuário envolvido na transação:

```bash
{"user_id": 123, "coins_balance": 110}
```

Se a operação não foi bem sucedida devemos retornar *stdout* um erro no formato abaixo contendo um código com a
descrição do que aconteceu. Por exemplo:

```bash
{"error": "user_has_insufficient_funds"}
```

## Regras de fraude

O sistema também precisa obedecer duas regras para evitar fraudes:

- Não pode haver um **amount_requested** maior do que um limite pré-determinado (ex: **1000**)
- Não pode haver um **amount_received** maior do que um limite pré-determinado (ex: **5000**)

Se uma operação disparar uma dessas regras de fraude o retorno da operação deve reportar um erro que identifique a
fraude ocorrida.

## Requisitos

- O balanço/valor de uma conta nunca deve ser negativo.
- Se o usuário não existir ainda, pode assumir que o saldo é zero.
- Seja mais objetivo e simples.
- Os dados devem ser mantidos em memória. Não deve ser usado banco de dados. O estado do programa vai ser calculado a
  cada execução e perdido no final dela.
- Escreva testes como se esse fosse um código real de produção, incluindo testes unitários e de integração.
- Valide os inputs e a operação e retorne erros de acordo com essas validações.
- Fique à vontade para usar ChatGPT, Google e afins. Pedimos pra desligar Copilot/Cursor Tab. E evite não peça pra IA
  resolver uma parte relevante/grande do problema.
- Comece por onde quiser: pelos testes, pelas bordas, pela lógica de negócio principal. Não tem resposta certa aqui.

## Requisito Extra (só se der tempo)

- Novo tipo de fraude: Não podem haver 3 ou mais eventos amount_requested para um mesmo usuário num intervalo de 1
  minuto
- Não ter mutabilidade


- Core (transações)
- validação (input e business)
- comunicação (stdin e stdout)

paradigma
orientado a objeto

Entidades
UserAccount
userId
balance
add
subtract
