function Alerta({ tipo, texto }) {
  
  let corDeFundo = "#e2e3e5"; 
  let corDaBorda = "#d6d8db";
  let corDoTexto = "#383d41";

  if (tipo === "sucesso") {
    corDeFundo = "#d4edda";
    corDaBorda = "#c3e6cb";
    corDoTexto = "#155724";
  } else if (tipo === "erro") {
    corDeFundo = "#f8d7da"; 
    corDaBorda = "#f5c6cb";
    corDoTexto = "#721c24";
  } else if (tipo === "aviso") {
    corDeFundo = "#fff3cd"; 
    corDaBorda = "#ffeeba";
    corDoTexto = "#856404";
  }

  const estiloAlerta = {
    backgroundColor: corDeFundo,
    borderColor: corDaBorda,
    color: corDoTexto,
    border: "1px solid",
    padding: "15px",
    margin: "10px 0",
    borderRadius: "4px",
    fontWeight: "bold"
  };

  return (
    <div style={estiloAlerta}>
      {texto}
    </div>
  );
}

export default function Exercicio24() {
  return (
    <div>
      <h3>Alertas do Sistema:</h3>

      <Alerta tipo="sucesso" texto="Parabéns! O formulário foi enviado com sucesso." />
      <Alerta tipo="erro" texto="Ops! Ocorreu um erro ao salvar os dados." />
      <Alerta tipo="aviso" texto="Atenção: Sua senha vai expirar em 3 dias." />
      
    </div>
  );
}