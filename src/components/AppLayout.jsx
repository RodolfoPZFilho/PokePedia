import { Link, Outlet } from 'react-router-dom';
import pokeball from '../assets/pokeball.svg';

export default function AppLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Ir para a página inicial">
          <img src={pokeball} alt="" />
          <span>PokéPedia</span>
        </Link>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
