import ListaLinks from "./components/ListaLinks";


function App() {
const links = [
 { id: 1, nome: "Google", url: "#" },
 { id: 2, nome: "YouTube", url: "#" }
];

  return (
    <>
      <ListaLinks links={links}/>
    </>
  )
}

export default App
