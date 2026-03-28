function ListaProdutosSimples(props){
    return(
        <>
        
        {props.produtos.map((produto, index) =>(
            <ul>
                <li key={index}>{produto}</li>
            </ul>
        ))}
        </>
    )
}

export default ListaProdutosSimples