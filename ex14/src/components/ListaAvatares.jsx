function ListaAvatares(props){
    return(
        <>
            {
                props.usuarios.map((usuario) =>(
                    <div>
                        <img src={usuario.avatar} alt={usuario.nome} />
                        <p>{usuario.nome}</p>
                    </div>
                ))
            }
        </>
    )
}
export default ListaAvatares