function ListaNumeros(props){
    
    return(
        <>
        <ul>
        {props.numeros.map((numero, index) =>(
            
        <li key={index}>{numero}</li>
            
        ))}
        </ul>
        </>
    )
}

export default ListaNumeros