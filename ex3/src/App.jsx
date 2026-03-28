
import './App.css'
import ListaUsuarios from './components/ListaUsuarios';

function App() {
  const usuarios = [
    { id: 1, nome: "João", idade: 20 },
    { id: 2, nome: "Maria", idade: 30 }
  ];

  console.log(usuarios)

  return(
    <>
     <ListaUsuarios usuarios={usuarios}/>
    </>
  )
}

export default App
