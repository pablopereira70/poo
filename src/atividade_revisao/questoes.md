**1. Por que não foi necessário declarar novamente os atributos `_id`, `_nome`, `_vida` e `_forcaAtaque` nas
classes Guerreiro e Mago?**
```text
Porque eles foram herdados da superclasse Jogador.
```
**2. A classe Guerreiro pode acessar diretamente o atributo `_forcaAtaque` da superclasse? Justifique.**
```text
Não, pois o _forcaAtaque é um atributo privado que pode ser acessado diretamente somente na classe Jogador, a classe Guerreiro recebe apenas um valor calculado pelo get da superclasse.
```
**3. Qual a diferença entre acessar `this._forcaAtaque` e `this.forcaAtaque`?**
```text
- this._forcaAtaque -> acessa diretamente o atributo privado;
- this.forcaAtaque -> recebe o valor calculado pelo get;
```
**4. Por que não foi implementado um método set para a propriedade vida?**
```text
Para que o princípio de encapsulamento não seja ferido. Além de que utilizando métodos eu posso impedir valores inválidos, já que um set dá o poder de alterar a vida à vontade.
```
**5. Qual a finalidade da palavra reservada `super()` nos construtores das subclasses?**
```text
Acessar o construtor da superclasse Jogador.
```
**6. Qual a diferença entre utilizar `super()` e `super.atacar()`?**
```text
super() -> chama o construtor da superclasse Jogador.
super.atacar() -> chama o método atacar da superclasse Jogador.
```
**7. Por que foi possível armazenar objetos das três classes em um único array do tipo `Jogador[]`?**
```text
Porque todos eles são instâncias da classe Jogador
```
**8. Onde ocorre a sobrescrita de métodos no exercício?**
```text
nos métodos atacar() tanto de Guerreiro como de Mago
```
**9. Por que foi necessário utilizar instanceof no método `recuperarMana()`, mas não no método `batalhar()`?**
```text
Porque apenas a classe Mago contém o método recuperarMana().
```
**10. O que precisaria ser alterado na classe Jogo caso fosse criada uma nova subclasse chamada Arqueiro,
que também sobrescrevesse `atacar()`?**
```text
Nada
```