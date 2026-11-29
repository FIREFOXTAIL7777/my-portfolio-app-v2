import { Home } from './Pages/Home/Home';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Services } from './Pages/Services/Services';

import './App.css';

function App() {
  return (
    <>
      <Header>
        <Home />
        <Services />
      </Header>
      <Footer />
    </>
  );
}

export default App;
