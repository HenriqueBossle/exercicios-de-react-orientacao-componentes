function Menu(props){
    return(
        <>
        <nav>
            <ul>
                {props.itens.map((item) =>(
                    <li>{item}</li>
                ))}
            </ul>
        </nav>
        </>
    )
}

export default Menu