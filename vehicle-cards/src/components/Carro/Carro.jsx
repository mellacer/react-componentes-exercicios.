function Carro({src, alt, nome, marca, modelo, ano, valor}) {
    return ( 
        <div className="carro">
            <img src={src} alt={alt} />
            <p>{nome}</p>
            <p>A marca do carro é: {marca}</p>
            <p>O modelo do carro é: {modelo}</p>
            <p>O ano de fabricação do carro é: {ano}</p>
            <p>O valor do carro é: {valor}</p>
        </div>
     );
}

export default Carro;