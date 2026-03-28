
function ListaNomes(lista){
    return (
    <ul>
        {lista.nomes.map((nome) => (
            <li>
                {nome}
            </li>
        ))}
    </ul>
    )
}

export default ListaNomes