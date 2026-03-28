function ListaArquivos(props){
    return(
        <>
            <ul>
                {props.arquivos.map((arquivo, index) => {
                    if(index == 0){
                        return <li key={index}>{arquivo}</li>
                    }
                })}
            </ul>
        </>
    )
}

export default ListaArquivos