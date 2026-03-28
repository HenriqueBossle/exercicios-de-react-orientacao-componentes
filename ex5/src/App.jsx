import './App.css'
import Menu from './components/Menu';

function App() {
  const itens = ["Home", "Sobre", "Contato"];

  return (

    <>
     <Menu itens={itens}/>
    </>
  )
}

export default App
