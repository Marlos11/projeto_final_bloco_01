import { Produto } from "./Produto";

export class ProdutosEstoque extends Produto {
  private _peso: number;

  constructor(id: number, nome: string, preco: number, categoria: string, peso: number) {
    super(id, nome, preco, categoria);
    this._peso = peso;
  }

  public get peso(): number {
    return this._peso;
  }
  public set peso(peso: number) {
    this._peso = peso;
  }

  public visualizar(): void {
    super.visualizar();
    console.log(`Peso: ${this._peso} Kg`)
  }
}