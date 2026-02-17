import React, {useState} from 'react';
import {
    Form,
    Button,
    Card,
    Row,
    Col,
} from 'react-bootstrap';
import { type Pokemon, pokemonService } from "../services/pokemon/pokemon.service.ts";

interface AddPokemonProps {
    onPokemonAdded: () => void;
}

export function AddPokemon({ onPokemonAdded }: AddPokemonProps) {
    const [formData, setFormData] = useState<Omit<Pokemon, 'id' | 'createdAt'>>({
        name: '',
        type: '',
        level: 1,
    });

    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'level' ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await pokemonService.add(formData);
            setFormData({ name: '', type: '', level: 1 });
            onPokemonAdded(); // Now this will work
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Card className="mb-4 shadow-sm">
            <Card.Header as="h5" className="bg-primary text-white">
                Add New Pokemon
            </Card.Header>
            <Card.Body>
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={5}>
                            <Form.Group className="mb-3">
                                <Form.Label>Pokemon Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleTextChange}
                                    placeholder="Enter pokemon name"
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>Type</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="type"
                                    value={formData.type}
                                    onChange={handleTextChange}
                                    placeholder="Enter pokemon type"
                                />
                            </Form.Group>
                        </Col>

                        <Col md={3}>
                            <Form.Group className="mb-3">
                                <Form.Label>Level</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="level"
                                    value={formData.level}
                                    onChange={handleTextChange}
                                    min={1}
                                    max={100}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                        <Button
                            variant="primary"
                            type="submit"
                            className="px-4"
                        >
                            Add Pokemon
                        </Button>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    );
}
