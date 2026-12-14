import React, { useEffect, useState } from 'react';
import { Container, Typography, Grid, CircularProgress, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import FilmCard from './FilmCard';

export default function Mainpage() {
  const [films, setFilms] = useState([]);
  const [halls, setHalls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8080/cinema/all').then(res => res.json()),
      fetch('http://localhost:8080/halls/all').then(res => res.json())
    ]).then(([filmsData, hallsData]) => {
      setFilms(filmsData);
      setHalls(hallsData);
      setLoading(false);
    }).catch(err => {
      console.error("Ошибка загрузки:", err);
      setLoading(false);
    });
  }, []);

  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 5 }} />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      {/* Секция с залами (твоя новая таблица) */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">Наши залы</Typography>
        <Button variant="contained" color="secondary" component={Link} to="/addhall">
          Добавить зал
        </Button>
      </Box>
      
      <Grid container spacing={2} sx={{ mb: 6 }}>
        {halls.map(hall => (
          <Grid  xs={12} sm={6} md={4} key={hall.id}>
            <Box sx={{ p: 2, border: '1px solid #ccc', borderRadius: 2 }}>
              <Typography variant="h6">{hall.hallName}</Typography>
              <Typography>Мест: {hall.seatsCount}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* Секция с фильмами (как в методичке) */}
      <Typography variant="h4" sx={{ mb: 2 }}>Каталог фильмов</Typography>
      <Grid container spacing={2}>
        {films.map(film => (
          <Grid  xs={12} sm={6} md={3} key={film.id}>
             <FilmCard film={film} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}