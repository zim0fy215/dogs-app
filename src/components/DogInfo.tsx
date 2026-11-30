import { useParams, Link } from "react-router";
import dogsData from "../data/dogs.json";
import type { Dog } from "../types/dog";

const dogs: Dog[] = dogsData;

function DogInfo() {
  const { id } = useParams();
  const dog = dogs.find((dog) => dog.id === Number(id));

  if (!dog) {
    return (
      <>
        <p>Nie znaleziono rasy o podanym identyfikatorze.</p>
        <Link to="/dogs">Powrót do listy ras</Link>
      </>
    );
  }

  return (
    <>
      <h1>{dog.name}</h1>
      <p>Waga: {dog.weightKg} kg</p>
      <p>Cena: {dog.pricePln} PLN</p>
      <p>{dog.description}</p>
      <Link to="/dogs">Powrót do listy ras</Link>
    </>
  );
}

export default DogInfo;
