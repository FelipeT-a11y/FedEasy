import { useState } from "react";

export default function Menu() {
  const [pedido, setPedido] = useState("");
  const [mensagem, setMensagem] = useState("");

  const cardapio = {
    segunda: "Pão com ovo + café",
    terca: "Tapioca + suco",
    quarta: "Sanduíche natural + chá",
    quinta: "Bolo + leite",
    sexta: "Misto quente + café"
  };

  const fazerPedido = async () => {
    if (!pedido) return alert("Escolha um item do cardápio!");

    const resposta = await fetch("/api/pedido", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pedido })
    });

    if (resposta.ok) {
      setMensagem("Pedido realizado com sucesso! Seu código será enviado.");
      setPedido("");
    } else {
      setMensagem("Erro ao fazer pedido.");
    }
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: 20 }}>
      <h1>📜 Cardápio da Semana</h1>
      <ul>
        {Object.entries(cardapio).map(([dia, prato]) => (
          <li key={dia}>
            <label>
              <input
                type="radio"
                name="pedido"
                value={prato}
                checked={pedido === prato}
                onChange={(e) => setPedido(e.target.value)}
              />
              <strong>{dia}:</strong> {prato}
            </label>
          </li>
        ))}
      </ul>
      <button onClick={fazerPedido}>Fazer Pré-venda</button>
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}