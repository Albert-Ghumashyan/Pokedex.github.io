import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import PokemonHome from './components/PokemonHome';
import PokemonDetails from './components/PokemonList/PokemonDetails';
  import './App.css';

function App() {
  return (
    <div className='App'>
      <div className='home-container container-width'>
        <AppProvider>
        <Router>
            <Routes>
              <Route path='/' element={<PokemonHome />} />
              <Route path='/details/:pokemonId' element={<PokemonDetails />} />
            </Routes>
          </Router>
        </AppProvider>
      </div>
    </div>
  );
}

export default App