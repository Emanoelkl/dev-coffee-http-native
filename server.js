const http = require("http");

// 2 ordens iniciais
const orders = [
  {
    id: 1,
    client: "Eu",
    item: "café preto",
    status: "pronto",
  },
  {
    id: 2,
    client: "Ele",
    item: "caputino",
    status: "cancelado",
  },
];

// variavel para incrementar o id
let idAtual = 3;

const server = http.createServer((req, res) => {
  // split para procurar por querys
  const [urlString, queryString] = req.url.split("?");
  // split para identificar :id na url
  const url = urlString.split("/");

  const query = {};
  // guardo o valor da query se existir
  if (queryString) {
    const [chave, valor] = queryString.split("=");
    query[chave] = valor;
  }

  // 1.endpoint PATCH /orders/:id/status
  if (
    url[1] === "orders" &&
    req.method === "PATCH" &&
    url[2] &&
    url[3] == "status"
  ) {
    let body = "";
    const id = url[2];
    // carrega o body
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      // procura pelo id
      const order = orders.find((i) => i.id == id);
      // id invalido
      if (!order) {
        res.writeHead(404, {
          "content-type": "application/json; charset=utf-8",
        });
        res.end(JSON.stringify({ error: "ID not found" }));
        return;
      }

      try {
        // verifica status validos
        const validStatus = ["pendente", "pronto", "cancelado"];
        const data = JSON.parse(body);
        // status invalido
        if (!data.status || !validStatus.includes(data.status)) {
          res.writeHead(400, {
            "content-type": "application/json; charset=utf-8",
          });
          res.end(JSON.stringify({ error: "Invalid Status" }));

          return;
        }

        // status alterado com sucesso
        order.status = data.status;
        res.writeHead(200, {
          "content-type": "application/json; charset=utf-8",
        });
        res.end(JSON.stringify(order));
      } catch (e) {
        res.writeHead(400, {
          "content-type": "application/json; charset=utf-8",
        });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
      }
    });

    return;
    // 2.endpoint GET /orders/:id
  } else if (url[1] === "orders" && req.method === "GET" && url[2]) {
    const id = url[2];
    // procura pelo id
    const order = orders.find((i) => i.id == id);
    // id invalido
    if (!order) {
      res.writeHead(404, {
        "content-type": "application/json; charset=utf-8",
      });
      res.end(JSON.stringify({ error: "ID not found" }));
      return;
    }
    // id encontrado com sucesso
    res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(order));

    return;
    // 3.endpoint DELETE /orders/:id
  } else if (url[1] === "orders" && req.method === "DELETE" && url[2]) {
    const id = url[2];
    // procura pelo id mas salva o index para deletar depois
    const order = orders.findIndex((i) => i.id == id);
    // id invalido
    if (order === -1) {
      res.writeHead(404, {
        "content-type": "application/json; charset=utf-8",
      });
      res.end(JSON.stringify({ error: "ID not found" }));
      return;
    }
    // ordem deletada com sucesso
    orders.splice(order, 1);
    res.statusCode = 204;
    res.end();

    return;
    // 4.endpoint GET /orders (com possivel query ?status=pendente|pronto|cancelado)
  } else if (url[1] === "orders" && req.method === "GET") {
    //procura por query
    if (query.status) {
      // filtra pela query
      const filtrados = orders.filter((i) => i.status === query.status);
      // lista tudo filtrado
      res.writeHead(200, {
        "content-type": "application/json; charset=utf-8",
      });
      res.end(JSON.stringify(filtrados));
      // sem query, lista tudo com suceso
    } else {
      res.writeHead(200, {
        "content-type": "application/json; charset=utf-8",
      });
      res.end(JSON.stringify(orders));
    }

    return;
    // 5.endpoint POST /orders
  } else if (url[1] === "orders" && req.method === "POST") {
    let body = "";
    // carrega o body
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        // procura por campos faltando
        if (!data.client || !data.item) {
          res.writeHead(400, {
            "content-type": "application/json; charset=utf-8",
          });
          res.end(JSON.stringify({ error: "Missing fields" }));
          // cria ordem com sucesso
        } else {
          const order = {
            id: idAtual,
            client: data.client,
            item: data.item,
            status: "pendente",
          };
          orders.push(order);
          // id incremental
          idAtual += 1;
          res.writeHead(201, {
            "content-type": "application/json; charset=utf-8",
          });
          res.end(JSON.stringify(order));
        }
      } catch (e) {
        res.writeHead(400, {
          "content-type": "application/json; charset=utf-8",
        });
        res.end(JSON.stringify({ error: "invalid JSON" }));
        console.log(e);
      }
    });

    return;
    // 6.enpoint ANY /*
  } else {
    res.writeHead(404, {
      "content-type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify({ error: "Page not found!" }));
  }
});

const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Server running http://localhost:${PORT}`);
});
