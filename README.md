# 🛒 CRUD de Produtos - E-commerce

Projeto desenvolvido em **TypeScript** com o objetivo de simular o gerenciamento de produtos de um e-commerce através de um sistema **CRUD em aplicação de console**.

O sistema permite cadastrar, listar, buscar, atualizar e remover produtos utilizando **Programação Orientada a Objetos (POO)**.

---

# 📚 Conceitos aplicados

Este projeto utiliza diversos conceitos importantes da programação orientada a objetos:

- Classes e Objetos
- Encapsulamento
- Herança
- Polimorfismo
- Classe Abstrata
- Interfaces
- Collections com Array
- Tratamento de Exceções
- Entrada de dados com `readline-sync`

---

# 🏗 Estrutura do Projeto

src
│
├── Menu.ts
│
├── controller
│ └── ProdutoController.ts
│
├── model
│ ├── Produto.ts
│ └── ProdutosEstoque.ts
│
└── repository
└── ProdutoRepository.ts


---

# ⚙️ Funcionalidades do Sistema

O sistema possui as seguintes operações:

1️⃣ **Cadastrar Produto**  
Permite adicionar um novo produto ao sistema.

2️⃣ **Listar Produtos**  
Exibe todos os produtos cadastrados.

3️⃣ **Buscar Produto por ID**  
Permite visualizar os dados de um produto específico.

4️⃣ **Atualizar Produto**  
Permite alterar as informações de um produto existente.

5️⃣ **Deletar Produto**  
Remove um produto do sistema.

6️⃣ **Sair do Sistema**

---

# 💻 Tecnologias utilizadas

- **TypeScript**
- **Node.js**
- **readline-sync**

---

# 📦 Instalação e execução

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/seuusuario/nome-do-repositorio.git

2️⃣ Entrar na pasta do projeto
cd nome-do-repositorio

3️⃣ Instalar dependências
npm install

4️⃣ Executar o projeto
ts-node src/Menu.ts

🎮 Exemplo do Menu

\*****************************************************
    TF-SPORTS - MENU DE PRODUTOS 
\*****************************************************

1 - Cadastrar Produto
2 - Listar todos os Produtos
3 - Buscar Produto por ID
4 - Atualizar Dados do Produto
5 - Apagar Produto
6 - Sair



