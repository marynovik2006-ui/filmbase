import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material';

export default function FilmCard({ film }) {
  return (
    <Card sx={{ maxWidth: 345, m: 2 }}>
      <CardMedia
        component="img"
        height="400"
        image={film.urlimage || 'https://via.placeholder.com/300x400?text=No+Image'}
        alt={film.headname}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {film.headname}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {film.zhanr} | {film.year} г.
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Режиссер: {film.director}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="primary">Подробнее</Button>
      </CardActions>
    </Card>
  );
}