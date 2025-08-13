import { useState } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const router = useRouter();

  const autenticar = (e) => {
    e.preventDefault();
    if (usuario === "admin" && senha === "1234") {
      router.push("/admin");
    } else {
      alert("Usuário ou senha incorretos!");
    }
  };

  return (
    <div style={{ fontFamily: 'Arial', padding: 20 }}>
      <h1>🔑 Login do Administrador</h1>
      <form onSubmit={autenticar}>
        <input
          type="text"
          placeholder="Usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        /><br /><br />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        /><br /><br />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}
