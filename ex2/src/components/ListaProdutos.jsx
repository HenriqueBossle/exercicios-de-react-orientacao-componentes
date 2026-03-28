function ListaProdutos(lista){
    return(
        <div>
            {lista.produtos.map((produto) => (
                <div>
                    <h1>
                        {produto.nome}
                    </h1>
                    <p>
                        {produto.preco}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default ListaProdutos