import { apiClient } from '../api/api-client.ts';

export interface Pokemon {
    id: number;
    name: string;
    type: string;
    level: number;
    createdAt: string;
}

export const pokemonService = {
    getAll: async (): Promise<Pokemon[]> => {
        const response = await apiClient.get('/pokemon');
        return response.data;
    },

    add: async (pokemon: Omit<Pokemon, 'id' | 'createdAt'>): Promise<Pokemon> => {
        const response = await apiClient.post('/pokemon', pokemon);
        return response.data;
    },

    delete: async (id: number): Promise<void> => {
        await apiClient.delete(`/pokemon/${id}`);
    },
};
