import TabelaSimples from "./components/TabelaSimples";


function App() {
const pessoas = [
 { id: 1, nome: "Ana" },
 { id: 2, nome: "Bruno" }
];

  return (
    <>
     <TabelaSimples pessoas={pessoas}/>
    </>
  )
}

export default App
