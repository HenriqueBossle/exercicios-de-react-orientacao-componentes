function ListaComentarios(props){
    return(
        <>
            {props.comentarios.map((comentario) =>(
                <div key={comentario.id}>
                    <p>{comentario.texto}</p>
                </div>
            ))}
        </>
    )
}

export default ListaComentarios