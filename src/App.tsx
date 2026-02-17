
import './App.css'
import {PokemonTable} from "./components/pokemon-table.tsx";
import {AddPokemon} from "./components/pokemon-add.tsx";
import {useCallback, useState} from "react";

function App() {

    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // This will be passed to AddPokemonForm
    const handlePokemonAdded = useCallback(() => {
        // Increment trigger to cause PokemonTable to refetch
        setRefreshTrigger(prev => prev + 1);
    }, []);


  return (
    <>
        <PokemonTable refreshTrigger={refreshTrigger} />
        <AddPokemon onPokemonAdded={handlePokemonAdded} />
    </>
  )
}

export default App
