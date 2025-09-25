import { Link } from 'react-router-dom';

function Navbar() {
  const navLinks = [
    { path: '/animais', label: 'Animais' },
    { path: '/favoritos', label: 'Favoritos' },
  ];

  return (
    <nav style={{ padding: '10px', backgroundColor: '#f0f0f0', display: 'flex', gap: '15px' }}>
      {navLinks.map((link) => (
        <Link key={link.path} to={link.path}>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default Navbar;