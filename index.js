import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = 3000;

app.get("/fipe/*", async (req, res) => {
  try {
    const path = req.params[0];
    const url = `https://fipe.parallelum.com.br/api/v2/${path}`;

    const response = await fetch(url, {
      headers: {
        "X-Subscription-Token": process.env.FIPE_TOKEN
      }
    });

    const data = await response.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: "Erro ao consultar FIPE" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Backend rodando na porta ${PORT}`);
});