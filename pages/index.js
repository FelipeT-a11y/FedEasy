export default function Home() {
  return (
    <div style={{ fontFamily: 'Arial', padding: 20 }}>
      <h1>🍽️ FedEasy</h1>
      <p>Bem-vindo ao nosso site! Escolha uma opção abaixo:</p>
      <ul>
        <li><a href="/menu">📜 Cardápio da Semana</a></li>
        <li><a href="/pesquisa">📊 Pesquisa de Satisfação</a></li>
        <li><a href="/login">🔑 Área do Administrador</a></li>
      </ul>
    </div>
  );
}