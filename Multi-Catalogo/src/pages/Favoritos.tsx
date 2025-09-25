import { useFavoritos } from '../contexts/FavoritosContext';
import Card from '../components/Card';

function Favoritos() {
  const { favoritos } = useFavoritos();

  return (
    <div>
      <h1>Meus Favoritos</h1>
      {favoritos.length === 0 ? (
        <p>Você ainda não tem nenhum item favorito.</p>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {favoritos.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favoritos;