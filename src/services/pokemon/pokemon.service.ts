import axios from 'axios';

export interface Pokemon {
    id: number;
    name: string;
    type: string;
    level: number;
    createdAt: string;
}

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const pokemonService = {
    getAll: async (): Promise<Pokemon[]> => {
        const response = await api.get('/' +
            'pokemon');
        return response.data;
    },

    add: async (pokemon: Omit<Pokemon, 'id' | 'createdAt'>): Promise<Pokemon> => {
        const response = await api.post('/pokemon', pokemon);
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await api.delete(`/pokemon/${id}`);
    },
};