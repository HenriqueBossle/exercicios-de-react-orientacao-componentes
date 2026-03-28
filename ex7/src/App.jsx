import ListaArquivos from "./components/ListaArquivos"

function App() {
  const arquivos=["foto.png", "doc.pdf"]
  
  return (
    <>
     
      <ListaArquivos arquivos={arquivos}/>

    </>
  )
}

export default App
