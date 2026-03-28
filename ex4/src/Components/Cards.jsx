function Cards(lista){
    return(
        <>
            <div className="card">
                {lista.posts.map((post) =>(
                    <div key={post.id}>
                        <h3>{post.titulo}</h3>
                        <p>{post.descricao}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Cards