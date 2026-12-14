import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Container, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function AddHall() {
  const [hallName, setHallName] = useState('');
  const [seatsCount, setSeatsCount] = useState('');
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    try {
      const response = await fetch('http://localhost:8080/halls/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            hallName: hallName, 
            seatsCount: parseInt(seatsCount) 
        }),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Зал успешно добавлен!' });
        setTimeout(() => navigate('/'), 1500); 
      } else {
        setMessage({ type: 'error', text: 'Ошибка при добавлении зала' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Ошибка сети' });
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Добавить кинозал
      </Typography>
      
      {message && <Alert severity={message.type} sx={{ mb: 2 }}>{message.text}</Alert>}

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Название зала"
          value={hallName}
          onChange={(e) => setHallName(e.target.value)}
          required
          fullWidth
        />
        <TextField
          label="Количество мест"
          type="number"
          value={seatsCount}
          onChange={(e) => setSeatsCount(e.target.value)}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" color="primary" size="large">
          Сохранить
        </Button>
      </Box>
    </Container>
  );
}