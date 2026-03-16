import { Produto } from "./Produto";

export class ProdutosEstoque extends Produto {
  private _quantidade: number;

  constructor(id: number, nome: string, preco: number, categoria: string, quantidade: number) {
    super(id, nome, preco, categoria);
    this._quantidade = quantidade;
  }

  public get quantidade(): number {
    return this._quantidade;
  }
  public set quantidade(quantidade: number) {
    this._quantidade = quantidade;
  }

  public visualizar(): void {
    super.visualizar();
    console.log(`quantidade: ${this._quantidade}`)
  }
}