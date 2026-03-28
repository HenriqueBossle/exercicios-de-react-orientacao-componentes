function ListaLinks(props){
    return(
        <>
            {props.links.map((link) => (
                <ul>
                    <li key={link.id}>
                        <a href={link.url}>{link.nome}</a>
                    </li>
                </ul>
            ))}
        </>
    )
}

export default ListaLinks