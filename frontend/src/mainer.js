import React from 'react';
import { Outlet } from 'react-router-dom';
import Appbar from './AccountMenu';

export default function Mainer() {
  return (
    <>
      <Appbar />
      <Outlet />
    </>
  );
}