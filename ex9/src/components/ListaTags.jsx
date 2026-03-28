function ListaTags(props){
    return(
        <>
            <div>
                {props.tags.map((tag, index) => (
                   <div key={index}>{tag}</div>
                        
                ))}
                  
            </div>
        </>
    )
}

export default ListaTags