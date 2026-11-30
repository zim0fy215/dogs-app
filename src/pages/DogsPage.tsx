import dogsData from "../data/dogs.json";
import type { Dog } from "../types/dog";
import DogCard from "../components/DogCard";
import { useState } from "react";

const dogs: Dog[] = dogsData;

function DogsPage() {
  const [content, changeContent] = useState("");
  const [choice, changeChoice] = useState("default");
  const [weight, changeWeight] = useState("all");

  const search = content.trim().toLowerCase();
  const filteredDogs = dogs.filter((dog) =>
    dog.name.toLowerCase().includes(search),
  );
  const filteredWeight = filteredDogs.filter((dog) => {
    switch (weight) {
      case "small":
        return dog.weightKg <= 5;
      case "medium":
        return dog.weightKg > 5 && dog.weightKg <= 10;
      case "large":
        return dog.weightKg > 10;
      default:
        return true;
    }
  });
  function sorting(a: Dog, b: Dog) {
    switch (choice) {
      case "alphabet":
        return a.name.localeCompare(b.name, "pl");
      case "asc":
        return a.pricePln - b.pricePln;
      case "desc":
        return b.pricePln - a.pricePln;
      default:
        return 0;
    }
  }

  const sortedDogs = [...filteredWeight].sort(sorting);

  return (
    <>
      <input
        type="text"
        value={content}
        onChange={(e) => changeContent(e.target.value)}
      />
      <select value={choice} onChange={(e) => changeChoice(e.target.value)}>
        <option value="default">Kolejnosc pliku JSON</option>
        <option value="alphabet">A-Z</option>
        <option value="asc">Najtańsze do najdroższych</option>
        <option value="desc">Najdroższe do najtańszych</option>
      </select>
      <select value={weight} onChange={(e) => changeWeight(e.target.value)}>
        <option value="small">Do 5 kg</option>
        <option value="medium">Pomiędzy 5 a 10 kg</option>
        <option value="large">Więcej niż 10 kg</option>
        <option value="all">Wszystkie</option>
      </select>

      {sortedDogs.length === 0 ? (
        <p>No dogs found.</p>
      ) : (
        <div>
          {sortedDogs.map((dog) => (
            <DogCard key={dog.id} dog={dog} />
          ))}
        </div>
      )}
    </>
  );
}

export default DogsPage;
