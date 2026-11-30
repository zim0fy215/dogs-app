import type { Dog } from "../types/dog";

type DogCardProps = {
  dog: Dog;
};

function DogCard({ dog }: DogCardProps) {
  return (
    <div>
      <h2>{dog.name}</h2>
      <p>Waga: {dog.weightKg} kg</p>
      <p>Cena: {dog.pricePln} PLN</p>
    </div>
  );
}

export default DogCard;
