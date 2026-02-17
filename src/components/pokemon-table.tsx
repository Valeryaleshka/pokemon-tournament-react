import { Table } from "react-bootstrap";
import { useEffect, useState } from "react";
import { type Pokemon, pokemonService } from "../services/pokemon/pokemon.service.ts";

interface PokemonTableProps {
    refreshTrigger: number;
}

export function PokemonTable({ refreshTrigger }: PokemonTableProps) {
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);

    useEffect(() => {
        void pokemonService.getAll().then(setPokemons);
    }, [refreshTrigger]);

    // Fixed: Make this a proper function
    const handleDelete = async (id: number) => {
        try {
            await pokemonService.delete(id);
            // Update state after successful deletion
            setPokemons(prevState => prevState.filter(pokemon => pokemon.id !== id));
        } catch (error) {
            console.error("Failed to delete pokemon:", error);
            // Optionally show an error message to the user
        }
    };

    return (
        <Table striped bordered hover>
            <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Level</th>
                <th>Created At</th>
                <th></th>
            </tr>
            </thead>
            <tbody>
            {pokemons.map((pokemon) => (
                <tr key={pokemon.id}>
                    <td>{pokemon.id}</td>
                    <td>{pokemon.name}</td>
                    <td>{pokemon.type}</td>
                    <td>{pokemon.level}</td>
                    <td>{new Date(pokemon.createdAt).toLocaleDateString()}</td>
                    <td>
                        <button
                            className="btn btn-danger"
                            onClick={() => handleDelete(pokemon.id)}
                        >
                            Delete
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </Table>
    );
}
