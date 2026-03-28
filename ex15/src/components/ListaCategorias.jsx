function ListaCategorias(props){
    return(
        <>
        <ul>
         {props.categorias.map((categoria, index) => (
            
                <li key={index}>{categoria}</li>
           
         ))}
         </ul>
        </>
    )
}

export default ListaCategorias