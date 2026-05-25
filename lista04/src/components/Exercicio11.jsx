

function Exercicio11(perfil) {

    return(
        <div>
            <p>Nome: {perfil.nome}</p>

            <div className="perfilEmail">
                <p>E-mail: {perfil.email} </p>
                <img src={perfil.src} alt={perfil.alt} className="perfilImg" />
            </div>
        </div>
    )
}

export default Exercicio11