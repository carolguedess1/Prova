import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{ 
        display: 'flex', 
        gap: '20px', 
        padding: '15px 30px', 
        backgroundColor: '#333', 
        color: 'white'
    }}>
      {/* O <Link> garante que a navegação seja rápida (SPA) */}
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
        Home (Todas as Tarefas)
      </Link>
      <Link to="/favoritos" style={{ color: 'white', textDecoration: 'none' }}>
        Favoritos
      </Link>
    </header>
  );
}

export default Header;