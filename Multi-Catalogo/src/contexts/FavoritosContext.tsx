import { createContext, useContext, useState, type ReactNode } from 'react';
import type { DataItem } from '../types';

interface FavoritosContextType {
  favoritos: DataItem[];
  adicionarFavorito: (item: DataItem) => void;
  removerFavorito: (id: number) => void;
}

const FavoritosContext = createContext<FavoritosContextType | undefined>(undefined);

export function useFavoritos() {
  const context = useContext(FavoritosContext);
  if (context === undefined) {
    throw new Error('useFavoritos deve ser usado dentro de um FavoritosProvider');
  }
  return context;
}

interface FavoritosProviderProps {
  children: ReactNode;
}

export function FavoritosProvider({ children }: FavoritosProviderProps) {
  const [favoritos, setFavoritos] = useState<DataItem[]>([]);

  const adicionarFavorito = (item: DataItem) => {
    setFavoritos((prevFavoritos) => {
      // Verifica se o item já está na lista
      const itemJaExiste = prevFavoritos.some(fav => fav.id === item.id);
      if (itemJaExiste) {
        return prevFavoritos; // Retorna a lista sem modificação
      }
      return [...prevFavoritos, item];
    });
  };

  const removerFavorito = (id: number) => {
    setFavoritos((prevFavoritos) => prevFavoritos.filter(item => item.id !== id));
  };

  const value = { favoritos, adicionarFavorito, removerFavorito };

  return (
    <FavoritosContext.Provider value={value}>
      {children}
    </FavoritosContext.Provider>
  );
}