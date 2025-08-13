import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "pedidos.json");

export default function handler(req, res) {
  if (req.method === "GET") {
    const pedidos = JSON.parse(fs.readFileSync(filePath));
    return res.status(200).json(pedidos);
  }

  if (req.method === "POST") {
    const { pedido } = req.body;
    const pedidos = JSON.parse(fs.readFileSync(filePath));
    const codigo = Math.floor(Math.random() * 10000);
    pedidos.push({ pedido, codigo });
    fs.writeFileSync(filePath, JSON.stringify(pedidos));
    return res.status(201).json({ sucesso: true });
  }

  if (req.method === "DELETE") {
    fs.writeFileSync(filePath, JSON.stringify([]));
    return res.status(200).json({ sucesso: true });
  }

  return res.status(405).end();
}