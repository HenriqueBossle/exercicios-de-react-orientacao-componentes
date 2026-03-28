function ListaEmails(props){
    return(
        <>
                {props.emails.map((email) => (
                    <div>
                        <strong>{email.assunto}</strong>
                        <p>{email.remetente}</p>
                    </div>
                ))}
        </>
    )
}

export default ListaEmails