import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Container, Alert } from '@mui/material';

export default function SignIn() {
  const [isLogin, setIsLogin] = useState(true); // true - Вход, false - Регистрация
  const [formData, setFormData] = useState({
    login: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState(null); // Сообщение об ошибке или успехе

  // Обработчик ввода в поля
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    // Адрес сервера
    const url = isLogin 
      ? 'http://localhost:8080/autorization' 
      : 'http://localhost:8080/add';

    try {
            const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,               // здесь будут login, email, password
          showotherfilms: false,     // явно отправляем флаги
          showforaddr: false
        }),
      });

      const text = await response.text(); // Сервер возвращает строку (AUTH/NOAUTH/текст ошибки)

      if (isLogin) {
        if (text === 'AUTH') {
          setMessage({ type: 'success', text: 'Вход выполнен успешно!' });
          // Здесь позже можно перенаправить на главную: navigate('/')
        } else {
          setMessage({ type: 'error', text: 'Неверный логин или пароль' });
        }
      } else {
        setMessage({ type: 'info', text: text }); // "Новый пользователь успешно добавлен" или ошибка
        if (text.includes('успешно')) {
          setIsLogin(true); // Переключаем на вкладку входа после регистрации
        }
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Ошибка сети. Сервер запущен?' });
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        {isLogin ? 'Вход в FilmBase' : 'Регистрация'}
      </Typography>
      
      {message && (
        <Alert severity={message.type} sx={{ mb: 2 }}>
          {message.text}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="Логин"
          name="login"
          value={formData.login}
          onChange={handleChange}
          required
          fullWidth
        />
        {!isLogin && (
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
          />
        )}
        <TextField
          label="Пароль"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
          fullWidth
        />
        <Button type="submit" variant="contained" color="primary" size="large">
          {isLogin ? 'Войти' : 'Зарегистрироваться'}
        </Button>
      </Box>

      <Box sx={{ textAlign: 'center', mt: 2 }}>
        <Button onClick={() => { setIsLogin(!isLogin); setMessage(null); }}>
          {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Есть аккаунт? Войти'}
        </Button>
      </Box>
    </Container>
  );
}