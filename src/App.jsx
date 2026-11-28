import { Routes, Route } from 'react-router';
import { Home } from './Pages/Home/Home';
import { Header } from './components/Header';

import './App.css';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
