import { Guerreiro, Jogador, Mago } from "./jogadores";
import { Jogo } from "./jogo";

// instância um jogo
let jogo : Jogo = new Jogo();

// Cadastro dos jogadores
console.log(jogo.incluir(new Jogador(1, "Arthur", 100, 15)));
console.log(jogo.incluir(new Guerreiro(2, "Thor", 100, 20, 10)));
console.log(jogo.incluir(new Mago(3, "Merlim", 100, 15, 20)));

// Arthur ataca Thor
jogo.batalhar(1, 2);
console.log(jogo.consultar(2)!.vida);

// Thor ataca Merlin
jogo.batalhar(2, 3);
console.log(jogo.consultar(3)!.vida);

// Merlin ataca Arthur
jogo.batalhar(3, 1);
console.log(jogo.consultar(1)!.vida);

// Merlin ataca Arthur novamente
jogo.batalhar(3, 1);
console.log(jogo.consultar(1)!.vida);

// Merlin ataca Arthur pela terceira vez
jogo.batalhar(3, 1);
console.log(jogo.consultar(1)!.vida);

// Thor ataca Arthur
jogo.batalhar(2, 1);
console.log(jogo.consultar(1)!.vida);

// Arthur tenta atacar Thor
console.log(jogo.consultar(2)!.vida);
jogo.batalhar(1, 2);
console.log(jogo.consultar(2)!.vida);

// contar jogadores vivos
console.log(jogo.contarJogadoresVivos());

// listar jogadores vivos
console.log(jogo.listarJogadoresVivos());

// recuperar mana
console.log(jogo.consultar(3));
jogo.recuperarMana(3, 30);
console.log(jogo.consultar(3));

// mais forte
console.log(jogo.consultarMaisForte());

// incluir outro jogador
console.log(jogo.incluir(new Jogador(2, "Pedro", 100, 13)));

// recuperar mana
jogo.recuperarMana(2, 50);