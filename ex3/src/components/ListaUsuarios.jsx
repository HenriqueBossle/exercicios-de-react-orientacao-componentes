function ListaUsuarios(lista){
    return(
        <>
        <ul>
            {lista.usuarios.map((usuario) =>(
                <li>{usuario.nome} - {usuario.idade}</li>
            ))}
        </ul>
        </>
    )
}

export default ListaUsuarios