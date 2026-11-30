import dogsData from "../data/dogs.json";
import type { Dog } from "../types/dog";
import DogCard from "../components/DogCard";
import { useState } from "react";
import { useSearchParams } from "react-router";

const dogs: Dog[] = dogsData;

function DogsPage() {
  const [content, changeContent] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const choice = searchParams.get("sort") ?? "default";
  const weight = searchParams.get("size") ?? "all";

  function changeParam(key: string, value: string) {
    setSearchParams((prev) => {
      prev.set(key, value);
      return prev;
    });
  }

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
      case "price-asc":
        return a.pricePln - b.pricePln;
      case "price-desc":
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
      <select value={choice} onChange={(e) => changeParam("sort", e.target.value)}>
        <option value="default">Kolejnosc pliku JSON</option>
        <option value="alphabet">A-Z</option>
        <option value="price-asc">Najtańsze do najdroższych</option>
        <option value="price-desc">Najdroższe do najtańszych</option>
      </select>
      <select value={weight} onChange={(e) => changeParam("size", e.target.value)}>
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
