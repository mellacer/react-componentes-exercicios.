function Pagina(props) {
  return (
    <div
      style={{
        backgroundColor: props.fundo,
        color: props.cor,
        padding: "20px"
      }}
    >
      <h1>{props.titulo}</h1>

      <p>{props.texto}</p>

      <button>{props.botao}</button>
    </div>
  );
}

export default function Exercicio30() {

  const pagina1 = {
    titulo: "Minha Página",
    texto: "Essa é uma página feita com props.",
    fundo: "white",
    cor: "purple",
    botao: "Entrar"
  };

  return (
    <div>
      <Pagina
        titulo={pagina1.titulo}
        texto={pagina1.texto}
        fundo={pagina1.fundo}
        cor={pagina1.cor}
        botao={pagina1.botao}
      />
    </div>
  );
}