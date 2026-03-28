import './App.css'
import ListaNomes from './components/ListaNomes';

function App() {
  const nomes = ["John", "Adam", "Noah"];

  return (
    <>
     <ListaNomes nomes={nomes}/>
    </>
  )
}

export default App
