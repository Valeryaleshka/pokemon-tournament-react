import { useCallback, useState } from 'react';
import { Button, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { AddPokemon } from '../components/pokemon-add.tsx';
import { PokemonTable } from '../components/pokemon-table.tsx';
import { useAuth } from '../context/auth-context.tsx';

export function PokemonPage() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const handlePokemonAdded = useCallback(() => {
        setRefreshTrigger((prev) => prev + 1);
    }, []);

    const handleLogout = async () => {
        await logout();
        navigate('/login', { replace: true });
    };

    return (
        <Container className="py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h4 mb-0">Pokemon</h1>
                <div className="d-flex align-items-center gap-3">
                    <span>
                        {user?.firstName} {user?.secondName ?? user?.lastName ?? ''} ({user?.login})
                    </span>
                    <Button variant="outline-danger" onClick={() => void handleLogout()}>
                        Logout
                    </Button>
                </div>
            </div>

            <PokemonTable refreshTrigger={refreshTrigger} />
            <AddPokemon onPokemonAdded={handlePokemonAdded} />
        </Container>
    );
}
