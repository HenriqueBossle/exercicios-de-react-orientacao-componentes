import ListaCategorias from "./components/ListaCategorias"


function App() {
const categorias = ["Tecnologia", "Esportes", "Música"];

  return (
    <>
      <ListaCategorias categorias={categorias} />
     
    </>
  )
}

export default App
