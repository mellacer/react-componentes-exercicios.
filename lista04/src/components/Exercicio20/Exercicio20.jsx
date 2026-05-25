import Footer from "./Footer"
import Header from "./header"
import Main from "./Main"

function Exercicio20({titulo, conteudo, direitos}) {

    return(
        <div className="Ex20">
            <Header titulo = {titulo} />
            <Main conteudo = {conteudo} />
            <Footer direitos = {direitos} />
        </div>
    )
}

export default Exercicio20