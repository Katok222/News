import './App.css';

import { Header } from './components/Header/Header';
import { Navigation } from './components/Navigation/Navigation';
import { News } from './components/News/News';
import { Search } from './components/Search/Search';
import { Banner } from './components/Banner/Banner';
import { Widgets } from './components/Widgets/Widgets';
import { Footer } from './components/Footer/Footer';

/**
 * Корневой компонент приложения.
 */
function App() {
  return (
    <>
      <Header />
      <Navigation />
      <News />
      <Search />
      <Banner />
      <Widgets />
      <Footer />
    </>
  );
}

export default App;