import readlinesync = require("readline-sync");
import { ProdutoController } from "./src/controller/ProdutoController";
import { ProdutosEstoque } from "./src/Model/ProdutosEstoque";

export function main() {

  let produtos: ProdutoController = new ProdutoController();

  let opcao: number;
  let id: number;
  let nome: string;
  let preco: number;
  let categoria: string;
  let quantidade: number;

  while (true) {
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("           TF-SPORTS - MENU DE PRODUTOS             ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("            1 - Cadastrar Produto                    ");
    console.log("            2 - Listar todos os Produtos             ");
    console.log("            3 - Buscar Produto por ID                ");
    console.log("            4 - Atualizar Dados do Produto           ");
    console.log("            5 - Apagar Produto                       ");
    console.log("            6 - Sair                                 ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("                                                     ");

    console.log("Entre com a opção desejada: ");
    opcao = readlinesync.questionInt("");

    if (opcao === 6) {
      console.log("\nTF-sports - O sua evolução começa aqui.");
      sobre();
      process.exit(0);
    }

    switch (opcao) {
      case 1:
        console.log("\n\nCadastrar Produto\n\n");

        console.log("Digite o ID do produto: ");
        id = readlinesync.questionInt("");

        console.log("Digite o nome do produto: ");
        nome = readlinesync.question("");

        console.log("Digite o preço do produto: ");
        preco = readlinesync.questionFloat("");

        console.log("Digite a categoria do produto: ");
        categoria = readlinesync.question("");

        console.log("Digite o quantidade do produto: ");
        quantidade = readlinesync.questionFloat("");

        produtos.cadastrar(
          new ProdutosEstoque(id, nome, preco, categoria, quantidade))
        keyPress();
        break;
      case 2:
        console.log("\n\nListar todos os Produtos\n\n");
        produtos.listarTodos();
        keyPress();
        break;
      case 3:
        console.log("\n\nBuscar Produto por ID\n\n");
        console.log("Digite o ID do produto: ")
        id = readlinesync.questionInt("");
        produtos.procurarPorId(id);
        keyPress();
        break;
      case 4:
        console.log("\n\nAtualizar Produto ");

        console.log("Digite o ID do produto: ");
        id = readlinesync.questionInt("");

        console.log("Digite o novo nome: ");
        nome = readlinesync.question("");

        console.log("Digite o novo preço: ");
        preco = readlinesync.questionFloat("");

        console.log("Digite a nova categoria: ");
        categoria = readlinesync.question("");

        console.log("Digite o novo quantidade: ");
        quantidade = readlinesync.questionFloat("");

        produtos.atualizar(
          new ProdutosEstoque(id, nome, preco, categoria, quantidade)
        );

        keyPress();
        break;
      case 5:
        console.log("\n\nDeletar Produto\n\n");

        console.log("Digite o ID do produto: ");
        id = readlinesync.questionInt("");

        produtos.deletar(id);
        break;
      default:
        console.log("\nOpção Inválida\n");
        break;

    }

  }
}

function sobre(): void {
  console.log("\n*****************************************************");
  console.log("Projeto Desenvolvido por:Marlos Franklin");
  console.log("Generation Brasil - marloss@genstudents.or");
  console.log("https://github.com/Marlos11");
  console.log("*****************************************************");
}

function keyPress(): void {
  console.log("\nPressione enter para continuar...");
  readlinesync.prompt();
}
main();