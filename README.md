# DEV COFFEE API

servidor HTTP funcional utilizando exclusivamente as capacidades oferecidas pela biblioteca padrão do Node.js

Feito por **[Emanoel Espindola Ramires](https://github.com/Emanoelkl)**

---

## Pré-requisitos

- [Node.js](https://nodejs.org) instalado (versão 18 ou superior recomendada).
- [VSCode](https://code.visualstudio.com) instalado
- Extensão **REST Client** no VS Code (para executar os testes prontos).

---

## Como executar

1. Clone ou baixe este repositório pelo github e abra a pasta no VS Code.
2. Abra o terminal na pasta e inicie o servidor pelo script:

```bash
   npm start
```

3. O servidor estará rodando em `http://localhost:4000`

---

## Como testar as rotas (usando o arquivo `.http`)

Para facilitar os testes sem precisar de programas externos, o projeto já inclui um arquivo com todas as requisições prontas.

1. No VS Code, instale a extensão **REST Client** (autor: _Huachao Mao_).
2. Com o servidor rodando no terminal, abra o arquivo `requests.http` na raiz do projeto.
3. Clique no botão **`Send Request`** que aparece logo acima de cada bloco de requisição para executá-la e visualizar a resposta ao lado.

---

## Endpoints Disponíveis

| `GET` | `/orders` | lista todas ordens (aceita filto com query)
| `GET` | `/orders/:id` | lista ordem pelo id
| `POST` | `/orders` | cria uma ordem
| `DELETE` | `/orders/:id` | delete ordem por id
| `PATCH` | `/orders/:id/status` | modifica status da ordem
| `ANY` | `/*` | qualquer rota não mapeada

---
