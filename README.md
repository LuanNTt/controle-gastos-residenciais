# Controle de Gastos Residenciais

Sistema de controle de gastos residenciais desenvolvido como desafio técnico para vaga de estágio em TI (Desenvolvimento).

Permite cadastrar pessoas, registrar transações (receitas/despesas) e consultar totais (receitas, despesas e saldo) por pessoa e de forma geral.

## Tecnologias

- **Back-end:** .NET 8 / ASP.NET Core Web API (C#)
- **Persistência:** Entity Framework Core + SQLite (arquivo local `controlegastos.db`, os dados permanecem salvos entre execuções)
- **Front-end:** React + TypeScript (Vite)

## Estrutura do repositório

```
.
├── backend/
│   └── ControleGastos.Api/
│       ├── Controllers/     -> Endpoints da API (Pessoas, Transações, Totais)
│       ├── Services/        -> Regras de negócio
│       ├── Models/          -> Entidades (Pessoa, Transacao)
│       ├── DTOs/             -> Objetos de entrada/saída da API
│       ├── Data/             -> DbContext (EF Core)
│       ├── Middleware/       -> Tratamento global de exceções
│       └── Exceptions/       -> Exceções de negócio customizadas
└── frontend/
    └── src/
        ├── api/              -> Cliente HTTP e chamadas à API
        ├── pages/             -> Telas (Pessoas, Transações, Totais)
        ├── components/        -> Componentes reutilizáveis
        └── types/             -> Tipos TypeScript (espelham os DTOs do back-end)
```

## Regras de negócio implementadas

- Cadastro de pessoas com **id gerado automaticamente**, nome e idade.
- Ao **excluir uma pessoa**, todas as transações vinculadas a ela são excluídas em cascata (configurado no `AppDbContext` com `DeleteBehavior.Cascade`).
- Cadastro de transações com **id gerado automaticamente**, descrição, valor, tipo (receita/despesa) e pessoa vinculada.
- A **pessoa informada em uma transação precisa existir** — caso contrário a API retorna erro 404.
- **Pessoas menores de 18 anos só podem cadastrar despesas** — validado tanto no back-end (regra de negócio real, em `TransacaoService`) quanto refletido na interface (o front-end desabilita a opção "Receita" quando a pessoa selecionada é menor de idade).
- Consulta de totais: lista cada pessoa com total de receitas, total de despesas e saldo (receita − despesa), e ao final exibe o total geral de todas as pessoas.

## Como executar

### Pré-requisitos

- [.NET SDK 8.0+](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/) e npm

### 1. Back-end (API)

```bash
cd backend/ControleGastos.Api
dotnet restore
dotnet run
```

A API sobe em `http://localhost:5000` e o Swagger (documentação interativa dos endpoints) fica disponível em `http://localhost:5000/swagger`.

O banco SQLite (`controlegastos.db`) é criado automaticamente na primeira execução, dentro da pasta `backend/ControleGastos.Api`, e os dados persistem entre execuções.

### 2. Front-end (React)

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173` e já está configurada para consumir a API em `http://localhost:5000/api`.

> Caso o back-end rode em outra porta/endereço, crie um arquivo `frontend/.env` com `VITE_API_URL=http://SEU_ENDERECO/api`.

## Endpoints da API

| Método | Rota               | Descrição                                   |
|--------|---------------------|----------------------------------------------|
| GET    | `/api/pessoas`       | Lista todas as pessoas                        |
| POST   | `/api/pessoas`       | Cadastra uma pessoa (`{ nome, idade }`)       |
| DELETE | `/api/pessoas/{id}`  | Exclui uma pessoa (e suas transações)         |
| GET    | `/api/transacoes`    | Lista todas as transações                     |
| POST   | `/api/transacoes`    | Cadastra uma transação (`{ descricao, valor, tipo, pessoaId }`) |
| GET    | `/api/totais`        | Retorna os totais por pessoa e o total geral  |

## Observações

- Foram adicionadas validações complementares (ex: valor da transação maior que zero, nome obrigatório) como boa prática, sem alterar o comportamento especificado no desafio.
- O tratamento de erros de negócio é centralizado em um middleware (`ExceptionMiddleware`), retornando respostas HTTP padronizadas (`400` para violação de regra de negócio, `404` para recurso não encontrado).
