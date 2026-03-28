import ListaComentarios from "./components/ListaComentarios";


function App() {
  const comentarios = [
    { id: 1, texto: "Muito bom!" },
    { id: 2, texto: "Gostei!" }
  ];

  return (
    <>
      <ListaComentarios comentarios={comentarios} />
    </>
  )
}

export default App
