import React from 'react';
import './App.css';
import SignIn from './SignIn';
import { Routes, Route } from 'react-router-dom';
import Mainer from './mainer';
import Mainpage from './Mainpage';
import Error from './Error';
import AddHall from './AddHall';

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Mainer />}>
          <Route index element={<Mainpage />} />
          <Route path="signin" element={<SignIn />} />
          <Route path="addhall" element={<AddHall />} />
          <Route path="*" element={<Error />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;