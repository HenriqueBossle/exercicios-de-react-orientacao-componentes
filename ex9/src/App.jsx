import ListaTags from "./components/ListaTags"


function App() {
  const tags = ["React", "JS", "CSS"];

  return (
    <>
      <ListaTags tags={tags}/>
    </>
  )
}

export default App
