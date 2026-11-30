import { Link } from "react-router";
import type { Dog } from "../types/dog";

type DogCardProps = {
  dog: Dog;
};

function DogCard({ dog }: DogCardProps) {
  return (
    <div className="dog-card">
      <h2>
        <Link to={`/dogs/${dog.id}`}>{dog.name}</Link>
      </h2>
      <p>Waga: {dog.weightKg} kg</p>
      <p>Cena: {dog.pricePln} PLN</p>
    </div>
  );
}

export default DogCard;
