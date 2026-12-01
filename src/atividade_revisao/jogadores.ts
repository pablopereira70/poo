export class Jogador{
    private _id: number;
    private _nome: string;
    private _vida: number;
    private _forcaAtaque: number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number){
        this._id = id;
        this._nome = nome;

        if(vida < 0 || vida > 100) this._vida = 1;
        else this._vida = vida;
        
        if(forcaAtaque <= 0) this._forcaAtaque = 1;
        else this._forcaAtaque = forcaAtaque;
    }

    get id(): number{
        return this._id;
    }

    get nome(): string{
        return this._nome;
    }

    get vida(): number{
        return this._vida;
    }

    get forcaAtaque(): number{
        return this._forcaAtaque;
    }

    set nome(nome: string){
        this._nome = nome;
    }

    receberDano(valor: number): void{
        if(valor <= 0) return;
        if(this.estaVivo()) this._vida -= valor;
        if(this._vida < 0) this._vida = 0;
    }

    atacar(adversario: Jogador): void{
        adversario.receberDano(this._forcaAtaque);
    }

    estaVivo(): boolean{
        if(this._vida > 0) return true;
        else return false;
    }

    recuperarVida(valor: number): void{
        if(valor > 0){
            this._vida += valor;
            if(this._vida > 100) this._vida = 100;
        }
    }
}

export class Guerreiro extends Jogador{
    private _bonusAtaque : number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number, bonusAtaque: number){
        super(id, nome, vida, forcaAtaque);
        if(bonusAtaque < 0) this._bonusAtaque = 0;
        else this._bonusAtaque = bonusAtaque;
    }

    get bonusAtaque(): number{
        return this._bonusAtaque;
    }

    atacar(adversario: Jogador){
        super.atacar(adversario);
        adversario.receberDano(this._bonusAtaque);
    }
}

export class Mago extends Jogador{
    private _mana : number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number, mana: number){
        super(id, nome, vida, forcaAtaque);
        if(mana >= 0 && mana <= 100) this._mana = mana;
        else this._mana = 0;
    }

    get mana(): number{
        return this._mana;
    }

    atacar(adversario: Jogador): void{
        if(this._mana >= 10){
            super.atacar(adversario);
            super.atacar(adversario);
            this._mana -= 10;
        } else{
            super.atacar(adversario);
        }
    }

    recuperarMana(valor: number): void {
        if(valor > 0){
            this._mana += valor;
            if(this._mana > 100) this._mana = 100;
        }
    }
}