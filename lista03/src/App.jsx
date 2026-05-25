//1º parte - imports
//2º parte - function
//3º parte - 

import Exercicio01 from "./components/Exercicio01"
import Exercicio02 from "./components/Exercicio02"
import Exercicio03 from "./components/Exercicio03"
import Exercicio04 from "./components/Exercicio04"
import Exercicio05 from "./components/Exercicio05"
import Exercicio06 from "./components/Exercicio06"
import Exercicio07 from "./components/Exercicio07"
import Exercicio08 from "./components/Exercicio08"
import Exercicio09 from "./components/Exercicio09"
import Exercicio10 from "./components/Exercicio10"

import './App.css'

function App() {

  return(
    <>
      <h1>Exercicios de React</h1><br /> <br />

      <h2>Exercicio01</h2>
      <Exercicio01 texto = "Exibir um Título" /><br /><br />

      <h2>Exercicio02</h2>
      <Exercicio02 p = "Exibir um paragrafo"/><br /><br />

      <h2>Exercicio03</h2>
      <Exercicio03 src = "https://petanjo.com/blog/wp-content/uploads/2022/09/coelho-de-estimacao-2-768x577.jpg" alt = "Imagem de um coelho" /><br /><br />

      <h2>Exercicio04</h2>
      <Exercicio04 label = "Compre Agora" /><br /><br />

      <h2>Exercicio05</h2>
      <Exercicio05 nome = "Mary" idade = "21"/><br /><br />

      <h2>Exercicio06</h2>
      <Exercicio06 nome = "Notebook" preco = "R$5.299,99" /><br /><br />

      <h2>Exercicio07</h2>
      <Exercicio07 nome = "Mary" /><br /><br />

      <h2>Exercicio08</h2>
      <Exercicio08 
      src = "https://proforged.com/product_images/uploaded_images/1967-chevrolet-impala-6.jpg" alt = "Chevrolet Impala 1967"
      titulo = "Chevrolet Impala 1967"
      descricao = "Um clássico muscle car americano de quatro portas, icônico por sua carroceria hardtop e pintura preta profunda. Com um motor V8 potente e ronco inconfundível, este modelo de 1967 personifica a resistência e a autoridade nas estradas, unindo elegância vintage a uma estrutura robusta." /><br /><br />

      <h2>Exercicio09</h2>
      <Exercicio09 ano = "2026" /><br /><br />

      <h2>Exercicio10</h2>
      <Exercicio10 mensagem = "Saiu para entrega" /><br /><br />

    </>
  )
}

export default App