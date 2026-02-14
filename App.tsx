import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Works from './pages/Works';
import Materials from './pages/Materials';
import Guestbook from './pages/Guestbook';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="works" element={<Works />} />
          <Route path="materials" element={<Materials />} />
          <Route path="guestbook" element={<Guestbook />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;