import { useState } from "react";
import { Routes, Route } from "react-router";
import DogsPage from "./DogsPage";
import DogInfo from "../components/DogInfo";

function DogsLayout() {
  const [favorites, setFavorites] = useState<number[]>([]);

  function toggleFavorite(id: number) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  return (
    <Routes>
      <Route index element={<DogsPage favoritesCount={favorites.length} />} />
      <Route
        path=":id"
        element={
          <DogInfo favorites={favorites} onToggleFavorite={toggleFavorite} />
        }
      />
    </Routes>
  );
}

export default DogsLayout;
