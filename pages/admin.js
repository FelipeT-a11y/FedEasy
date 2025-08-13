import { useState, useEffect } from "react";

export default function Admin() {
  const [pedidos, setPedidos] = useState([]);

  const carregarPedidos = async () => {
    const resp = await fetch("/api/pedido");
    const dados = await resp.json();
    setPedidos(dados);
  };

  const limparPedidos = async () => {
    if (confirm("Tem certeza que deseja apagar todos os pedidos?")) {
      await fetch("/api/pedido", { method: "DELETE" });
      setPedidos([]);
    }
  };

  useEffect(() => {
    carregarPedidos();
  }, []);

  return (
    <div style={{ fontFamily: 'Arial', padding: 20 }}>
      <h1>📋 Painel do Administrador</h1>
      <button onClick={limparPedidos}>🗑️ Apagar todos os pedidos</button>
      <h2>Pedidos:</h2>
      <ul>
        {pedidos.map((p, i) => (
          <li key={i}>{p.codigo} — {p.pedido}</li>
        ))}
      </ul>
    </div>
  );
}