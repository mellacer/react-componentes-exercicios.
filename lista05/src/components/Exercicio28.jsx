function Formulario(props) {
  return (
    <div>
      <h2>{props.titulo}</h2>

      {props.campos.map((campo, index) => (
        <div key={index}>
          <p>{campo}</p>

          <input type="text" />
        </div>
      ))}

      <button>Enviar</button>
    </div>
  );
}

export default function Exercicio28() {

  const camposFormulario = [
    "Nome",
    "Email",
    "Senha"
  ];

  return (
    <div>
      <Formulario
        titulo="Meu Formulário"
        campos={camposFormulario}
      />
    </div>
  );
}