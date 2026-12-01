# Resumo

Essa atividade busca criar um sistema simples de gerenciamento de um jogo de batalha. De modo que os diferentes tipos de jogadores possam ser cadastrados e realizarem ataques entre si. O jogo deverá possuir três tipos de jogadores: `Jogador comum`, `Guerreiro` e `Mago`.

## Regras gerais

- Todos os atributos devem são privados.
- Os nomes dos atributos devem iniciar com `_`(underscore).
- Utilizar métodos de acesso get e set somente se necessário.
- Não duplicar atributos e métodos que possam ser herdados

## Organização

- [`jogadores.ts`](jogadores.ts): Define as entidades do jogo (`Jogador comum`, `Guerreiro` e `Mago`).
- [`jogo.ts`](jogo.ts): Gerencia a coleção de jogadores e orquestra as partidas.
- [`testes.ts`](testes.ts): Instacia o jogo e os jogadores para validar os cenários.

## Hierarquia de classes

![Diagrama de classes](http://www.plantuml.com/plantuml/proxy?cache=no&src=https://raw.githubusercontent.com/pablopereira70/poo/main/src/atividade_revisao/diagrama.puml)

## Classe jogador

Objetivos:

- Criar a classe Jogador Scom os seguintes atributos privados:

| Atributo | Tipo | Descrição |
| :--- | :--- | :--- |
| _id | `number` | Identificador único |
| _nome | `string` | Nome do jogador |
| _vida | `number` | Pontos de vida |
| _forcaAtaque | `number` | Dano de um ataque comum |

a) o construtor recebe esses quatro atributos como parâmetro respeitando as seguintes regras:
- A vida inicial deve estar entre 0 a 100.
- A força de ataque deve ser positiva.

b) crie apenas os métodos de acesso necessários.

c) crie o método `receberDano()` que diminui a vida do jogador. A vida nunca pode ficar abaixo de zero.

d) crie o método `atacar()`que reduz a vida do adversário de acordo com a força de ataque. Utilize o `receberDano()`do adversário.

e) crie o método `estaVivo()` que retorna verdadeiro caso a vida seja superior a zero e falso caso contrário.

f) crie o método `recuperarVida()` que aumenta vida, respeitando o limite de 100 pontos. 

Os métodos `receberDano()` e `recuperarVida()` devem ignorar valores menores ou iguais a zero.

## Classe guerreiro

Objetivos:

- Criar a classe guerreiro que herde jogador e possui o atributo adicional `_bonusAtaque: number`.

a) implemente o construtor com `super()`. O bônus deve ser maior ou igual a zero.

b) crie apenas os métodos de acesso necessários.

c) sobrescreva o método `atacar()`, O dano deve ser a soma da força de ataque normal com o bônus.

## Classe mago

Objetivos:

- Crie a classe Mago que herde de Jogador e possui o atributo adicional `_mana: number`.

a) implemente o construtor com `super()`. O mana deve estar entre 0 e 100.

b) crie apenas os métodos de acesso necessários.

c) sobrescreva o método `atacar()`, para que caso o mana seja de pelo menos 10 pontos,  cause o dobro de dano e consuma 10 manas, se não realize apenas um ataque comum.

d) implemente o método `recuperarMana()` que aumenta o mana até o limite de 100 pontos, ignorando valores não positivos.

## Classe jogo

Objetivos:

- Crie a classe `Jogo`, responsável por gerenciar os jogadores e as batalhas.

a) Crie o atributo `jogadores` que dece ser um array de objetos do tipo `Jogador` e atribua a vazio.

b) Crie o método `incluir()` que inclui um jogador desde que não exista outro com o mesmo ID. Retorna se a inclusão foi realizada.

c) Crie o método `consultar()` que retorna o jogador correspondente ao ID ou null.

d) Crie o método `excluir()` que exclui um jogador pelo ID. Retorna se a exclusão foi realizada.

e) Crie o método `batalhar()` que realiza um ataque entre dois jogadores. Caso os dois jogadores estejam vivos e não sejam o mesmo jogador.

f) Crie o método `contarJogadoresVivos()` que retorna a quantidade de jogadores vivos.

g) Crie o método `listarJogadoresVivos()` que retorna um novo array contendo apenas jogadores vivos.

h) Crie o método `recuperarMana()` que recupera mana de um jogador, caso seja um mago.

i) Crie o método `consultarMaisForte()` que retorna o jogador vivo com maior força de ataque ou null se não houver jogadores vivos. Em caso de empate, retorna o primeiro encontrado.

## Testes da aplicação

| Operação | Resultado esperado |
| :--- | :--- |
| Arthur ataca Thor | Thor fica com 85 de vida |
| Thor ataca Merlin | Merlin fica com 70 de vida |
| Merlin ataca Arthur | Arthur fica com 70 de vida |
| Merlin ataca Arthur novamente | Arthur fica com 40 de vida |
| Merlin ataca Arthur pela terceira vez | Arthur fica com 25 de vida, pois o mago está sem mana |
| Thor ataca Arthur | Arthur fica com 0 de vida |
| Arthur tenta atacar Thor | Ataque não realizado |
| Contar jogadores vivos | 2 jogadores |
| Listar jogadores vivos | Thor e Merlin |
| Recuperar 30 de mana de Merlin | Merlin fica com 30 de mana |
| Consultar jogador mais forte | Thor |
| Incluir outro jogador com ID 2 | Inclusão não realizada |
| Recuperar 50 de mana de Thor | Operação não realizada |

## Questões conceituais

[Acesse aqui](questoes.md)

## Desafio adicional

Objetivo:

- implementar na classe `Jogo` o metódo `duelar()` que deve fazer com que os dois jogadores se ataquem alternadamente até que um deles seja derrotado. Retorne o jogador vencedor ou null caso o duelo não possa ser realizado.