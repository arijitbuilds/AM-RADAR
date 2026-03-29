import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Trending } from './pages/Trending';
import { Categories } from './pages/Categories';
import { History } from './pages/History';
import { Saved } from './pages/Saved';
import { Settings } from './pages/Settings';
import { PreviewProvider } from './context/PreviewContext';

export default function App() {
  return (
    <BrowserRouter>
      <PreviewProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="trending" element={<Trending />} />
            <Route path="categories" element={<Categories />} />
            <Route path="history" element={<History />} />
            <Route path="saved" element={<Saved />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </PreviewProvider>
    </BrowserRouter>
  );
}
