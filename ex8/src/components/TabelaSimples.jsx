function TabelaSimples(props){
    return (
        <>
            <table>
                <tbody>
                    {props.pessoas.map((pessoa, index) => (
                        <tr key={index}>
                            <td>{pessoa.nome}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}
export default TabelaSimples