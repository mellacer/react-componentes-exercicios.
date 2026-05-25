function Moto({src, alt, nome, marca, modelo, ano, valor}) {
    return ( 
        <div className="moto">
            <img src={src} alt={alt} />
            <p>{nome}</p>
            <p>A marca da moto é: {marca}</p>
            <p>O modelo da moto é: {modelo}</p>
            <p>O ano de fabricação da moto é: {ano}</p>
            <p>O valor da moto é: {valor}</p>
        </div>
     );
}

export default Moto;