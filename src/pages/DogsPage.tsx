import dogsData from "../data/dogs.json";
import type { Dog } from "../types/dog";
import DogCard from "../components/DogCard";
import { useState } from "react";

const dogs: Dog[] = dogsData;

function DogsPage() {
  const [content, changeContent] = useState("");
  const [choice, changeChoice] = useState("default");

  const search = content.trim().toLowerCase();
  const filteredDogs = dogs.filter((dog) =>
    dog.name.toLowerCase().includes(search),
  );

  function sorting(a: Dog, b: Dog) {
    switch (choice) {
      case "alphabet":
        return a.name.localeCompare(b.name, "pl");
        break;
      case "asc":
        return a.pricePln - b.pricePln;
        break;
      case "desc":
        return b.pricePln - a.pricePln;
        break;
      default:
        break;
    }
  }

  const sortedDogs = [...filteredDogs].sort(sorting);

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
