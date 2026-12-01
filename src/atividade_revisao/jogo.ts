import {Jogador, Mago, Guerreiro} from "./jogadores";

export class Jogo{
    private _jogadores : Jogador[] = [];

    private indice(id: number): number{
        for(let i=0; i < this._jogadores.length; i++){
            if(this._jogadores[i]!.id == id) return i;
        }
        return -1;
    }

    incluir(jogador: Jogador): boolean{
        if(this.consultar(jogador.id) == null){
            this._jogadores.push(jogador);
            return true;
        }
        return false;
    }

    consultar(id: number): Jogador | null{
        for(let j of this._jogadores){
            if(j.id == id) return j;
        }
        return null
    }

    excluir(id: number): boolean{
        let index = this.indice(id);

        if(index != -1){
            for(let i=index; i < this._jogadores.length - 1; i++){
                this._jogadores[i] = this._jogadores[i+1]!;
            }
            this._jogadores.pop();
            return true;
        }

        return false;
    }

    batalhar(idAtacante: number, idAdversario: number): void{
        let atacante = this.consultar(idAtacante);
        let adversario = this.consultar(idAdversario);

        if(atacante != null && adversario != null && atacante != adversario && atacante.estaVivo() && adversario.estaVivo()){ 
            atacante.atacar(adversario);
        }
    }

    contarJogadoresVivos(): number{
        let vivos = 0;

        for(let j of this._jogadores){
            if(j.estaVivo()) vivos++;
        }

        return vivos;
    }

    listarJogadoresVivos(): Jogador[]{
        let jogadores = [];

        for(let j of this._jogadores){
            if(j.estaVivo()) jogadores.push(j);
        }

        return jogadores;
    }

    recuperarMana(id: number, valor: number): void{
        let jogador = this.consultar(id);

        if(jogador != null){
            if(jogador instanceof Mago) jogador.recuperarMana(valor);
        }
    }

    consultarMaisForte(): Jogador | null{
        if(this._jogadores.length > 0){
            let maisForte = this._jogadores[0];

            for(let j of this._jogadores){
                if(j.forcaAtaque > maisForte!.forcaAtaque) maisForte = j;
            }

            return maisForte!;
        }
        return null
    }
    
    duelar(id1: number, id2: number): Jogador | null{
        let jogador1 =  this.consultar(id1);
        let jogador2 = this.consultar(id2);

        if(jogador1 == null || jogador2 == null) return null;
        if(!jogador1.estaVivo() && !jogador2.estaVivo()) return null;

        while(true){
            jogador1.atacar(jogador2);

            if(!jogador2.estaVivo()) return jogador1;

            jogador2.atacar(jogador1);

            if(!jogador1.estaVivo()) return jogador2;
        }
    }
}