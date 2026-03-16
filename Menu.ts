import readlinesync = require("readline-sync");

export function main() {
  let opcao: number;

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
        break;
      case 2:
        console.log("\n\nListar todos os Produtos\n\n");
        break;
      case 3:
        console.log("\n\nBuscar Produto por ID\n\n");
        break;
      case 4:
        console.log("\n\nAtualizar Produto ");
        break;
      case 5:
        console.log("\n\nDeletar Produto\n\n");
        break;
      default:
        console.log("\nOpção Inválida\n");
        break;

    }

  }
}

export function sobre(): void {
  console.log("\n*****************************************************");
  console.log("Projeto Desenvolvido por:Marlos Franklin");
  console.log("Generation Brasil - marloss@genstudents.or");
  console.log("https://github.com/Marlos11");
  console.log("*****************************************************");
}

main();