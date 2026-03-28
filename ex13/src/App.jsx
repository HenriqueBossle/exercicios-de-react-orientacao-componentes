import ListaProdutosSimples from "./Components/ListaProdutosSimples";


function App() {
const produtos = ["Arroz", "Feijão", "Macarrão"];

  return (
    <>
      <ListaProdutosSimples produtos={produtos}/>
    </>
  )
}

export default App
