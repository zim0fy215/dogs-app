import { useParams, Link } from "react-router";
import dogsData from "../data/dogs.json";
import type { Dog } from "../types/dog";

const dogs: Dog[] = dogsData;

type DogInfoProps = {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
};

function DogInfo({ favorites, onToggleFavorite }: DogInfoProps) {
  const { id } = useParams();
  const dog = dogs.find((dog) => dog.id === Number(id));

  if (!dog) {
    return (
      <div className="dog-info">
        <p>Nie znaleziono rasy o podanym identyfikatorze.</p>
        <Link className="back-link" to="/dogs">
          Powrót do listy ras
        </Link>
      </div>
    );
  }

  return (
    <div className="dog-info">
      <h1>{dog.name}</h1>
      <p>Waga: {dog.weightKg} kg</p>
      <p>Cena: {dog.pricePln} PLN</p>
      <p className="description">{dog.description}</p>
      <button
        className={
          favorites.includes(dog.id) ? "favorite-btn active" : "favorite-btn"
        }
        onClick={() => onToggleFavorite(dog.id)}
      >
        {favorites.includes(dog.id)
          ? "Usuń z ulubionych"
          : "Dodaj do ulubionych"}
      </button>
      <Link className="back-link" to="/dogs">
        Powrót do listy ras
      </Link>
    </div>
  );
}

export default DogInfo;
