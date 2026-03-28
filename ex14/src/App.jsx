import ListaAvatares from "./components/ListaAvatares";


function App() {
const usuarios = [
 { id: 1, nome: "Ana", avatar: "url1" },
 { id: 2, nome: "Carlos", avatar: "url2" }
];

  return (
    <>
     <ListaAvatares usuarios={usuarios} />
    </>
  )
}

export default App
