import ListaEmails from './components/ListaEmails';
import './App.css'

function App() {
  const emails = [
    { id: 1, assunto: "Olá", remetente: "Ana" },
    { id: 2, assunto: "Reunião", remetente: "Carlos" }
  ];


  return (
    <>
      <ListaEmails emails={emails}/>
    </>
  )
}

export default App
