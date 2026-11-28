export default function App() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Navegación principal">
        <a className="wordmark" href="#inicio">faro<span>labs</span></a>
        <span className="coming-soon">Próximamente</span>
      </nav>
      <section className="hero" id="inicio">
        <div className="eyebrow"><span className="status-dot" /> Faro Labs</div>
        <h1>Un buen punto de partida para lo que viene.</h1>
        <p>Estamos preparando la nueva presencia digital de Faro Labs.</p>
      </section>
      <footer><span>Faro Labs</span><span>© {new Date().getFullYear()}</span></footer>
    </main>
  );
}
