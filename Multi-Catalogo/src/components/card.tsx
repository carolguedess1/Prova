import type { DataItem } from '../types';
import { useFavoritos } from '../contexts/FavoritosContext';

interface CardProps {
  item: DataItem;
}

function Card({ item }: CardProps) {
  const { favoritos, adicionarFavorito, removerFavorito } = useFavoritos();

  const isFavorito = favoritos.some(fav => fav.id === item.id);

  const handleToggleFavorito = () => {
    if (isFavorito) {
      removerFavorito(item.id);
    } else {
      adicionarFavorito(item);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', width: '300px' }}>

      <button onClick={handleToggleFavorito}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '5px 10px'
      }}
    >
      <span style={{ fontSize: '24px' }}>
        {isFavorito ? '❤️' : '🤍'}
      </span>
      {isFavorito ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos'}
    </button>
    </div>
  );
}

export default Card;