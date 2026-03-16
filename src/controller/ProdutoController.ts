import { error } from "node:console";
import { Produto } from "../Model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {
  private listaProduto: Array<Produto> = [];

  procurarPorId(id: number): void {
    try {
      const produto = this.buscarNoArray(id);

      if (produto !== null) {
        produto.visualizar();
      } else {
        throw new Error("Produto não encontrado!");
      }

    } catch (error: any) {
      console.log(error.message);
    }


  }
  cadastrar(produto: Produto): void {
    try {
      this.listaProduto.push(produto);
      console.log("Produto cadastrado com sucesso!");
    } catch (error) {
      console.log("Erro ao cadstrar produto: ")
    }

  }

  atualizar(produto: Produto): void {

    try {
      const index = this.listaProduto.findIndex(produto => produto.id === produto.id);
      if (index !== -1) {
        this.listaProduto[index] = produto;
        console.log("Produto atualizado com sucesso!");
      } else {
        throw new Error("Produto não encontrado");
      }
    } catch (error: any) {
      console.log(error.message);
    }
  }

  listarTodos(): void {
    try {
      if (this.listaProduto.length === 0) {
        throw new Error("Nenhum produto cadastrado");
      }
      for (let produto of this.listaProduto) {
        produto.visualizar();
      }
    } catch (error: any) {
      console.log(error.message);
    }
  }

  deletar(id: number): void {
    try {
      const index = this.listaProduto.findIndex(produto => produto.id === produto.id);
      if (index !== -1) {
        this.listaProduto.splice(index, 1);
        console.log("Produto deletado com sucesso!");
      } else {
        throw new Error("Produto não encontrado");
      }
    } catch (error: any) {
      console.log(error.message);
    }
  }

  private buscarNoArray(id: number): Produto | null {
    for (let produto of this.listaProduto) {
      if (produto.id === id) {
        return produto;
      }
    }
    return null;
  }

}