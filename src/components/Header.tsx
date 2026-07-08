type HeaderProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="logo" href="#">
        ⚽ Landslaget
      </a>
      <nav className="main-nav" aria-label="Hovedmeny">
        <ul>
          <li>
            <a href="#spillere">Spillere</a>
          </li>
          <li>
            <a href="#neste-kamp">Neste kamp</a>
          </li>
          <li>
            <a href="#statistikk">Statistikk</a>
          </li>
        </ul>
      </nav>
      <button
        className="theme-toggle"
        type="button"
        aria-label="Bytt mellom lyst og mørkt tema"
        onClick={onToggleTheme}
      >
        {theme === "dark" ? "☀️ Lyst tema" : "🌙 Mørkt tema"}
      </button>
    </header>
  );
}
