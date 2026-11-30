import dogsData from '../data/dogs.json'
import type { Dog } from '../types/dog'
import DogCard from '../components/DogCard'

const dogs: Dog[] = dogsData

function DogsPage() {
  return (
    <div>
      {dogs.map((dog) => (
        <DogCard key={dog.id} dog={dog} />
      ))}
    </div>
  )
}

export default DogsPage
