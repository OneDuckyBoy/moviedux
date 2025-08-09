import './styles.css';
import './App.css';
import MovieGrid from './components/MovieGrid';
import Header  from './components/Header';
import Footer  from './components/Footer';
function App() {

  return (
    <div className="App">
      <div className='container'>
      <Header/>
      <MovieGrid/>
      </div>
      <Footer />
    </div>
  );
}

export default App;
