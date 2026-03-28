import './App.css'
import Cards from './Components/Cards';

function App() {

  const posts = [
    { id: 1, titulo: "Post 1", descricao: "Texto 1" },
    { id: 2, titulo: "Post 2", descricao: "Texto 2" }
  ];


  return (
    <>
      <Cards posts={posts}/>
    </>
  )
}

export default App
