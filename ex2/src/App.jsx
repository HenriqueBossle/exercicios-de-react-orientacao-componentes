import './App.css'
import ListaProdutos from './components/ListaProdutos';

function App() {
  const produtos = [
    { id: 1, nome: "Mouse", preco: 50 },
    { id: 2, nome: "Teclado", preco: 100 }
  ];


  return (
    <>
      <ListaProdutos produtos={produtos}/>
    </>
  )
}

export default App
