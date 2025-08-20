import './App.css'
import Autores from './componentes/Autores/Main';
import Libros from './componentes/Libros/Main';
//https://api-libros.ctpoba.edu.ar/
function App() {

  return (
    <div className='App'>
      <Autores/>
      <Libros/>
    </div>
  )
}

export default App
