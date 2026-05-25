//1º parte - imports
//2º parte - function
//3º parte - 

import Exercicio11 from "./components/Exercicio11"
import Exercicio12 from "./components/Exercicio12"
import Exercicio13 from "./components/Exercicio13"
import Exercicio14 from "./components/Exercicio14"
import Exercicio15 from "./components/Exercicio15"
import Exercicio16 from "./components/Exercicio16"
import Exercicio17 from "./components/Exercicio17"
import Exercicio18 from "./components/Exercicio18"
import Exercicio19 from "./components/Exercicio19"
import Exercicio20 from "./components/Exercicio20/Exercicio20"

import './App.css'

function App() {

  const frutas = ["Maça", "Banana", "Morango", "Uva", "Melancia", "Amora", "Manga", "Mirtilo"];

  const navbar = [
    {nome: "Pizzas", link: "https://www.ogastronomo.com.br/buffet-em-domicilio/15-sabores-de-pizza-mais-pedidos-no-brasil"},
    {nome: "Saladas", link: "https://harpersbazaar.uol.com.br/estilo-de-vida/dia-da-salada-bazaar-indica-os-melhores-pratos-em-sao-paulo/"},
    {nome: "Sobremesas", link: "https://www.estadao.com.br/paladar/radar/melhores-sobremesas-mundo-tasteatlas/?srsltid=AfmBOopfTdOPw221aWXic0q6Pjrle260C9ekgGsusK56X_ni-JBE_95v"}
  ];

  return(
    <>
      <h1>Exercicios de React</h1><br /> <br />

      <h2>Exercicio11</h2>
      <Exercicio11 nome = "Kauan"
      email = "kauanramalho@gmail.com" src = "https://i.pinimg.com/736x/5b/a1/66/5ba166e44f06ddc8f4c68cbd2392fde3.jpg" alt = "Foto de perfil do Kauan"
      /><br /><br />

      <h2>Exercicio12</h2>
      <Exercicio12 src = "https://m.media-amazon.com/images/I/51SM5xU-M1L._AC_SX679_.jpg" alt = "PlayStation®5 Slim Edição Digital" 
      nome = "PlayStation®5 Slim Edição Digital"
      preco = "3.899,99"
      descricao = "O PlayStation 5 combina CPU e GPU personalizadas com SSD de alta velocidade para oferecer desempenho avançado. Ele proporciona gráficos impressionantes e recursos inovadores como resposta tátil, gatilhos adaptáveis e áudio 3D, criando uma experiência de jogo mais imersiva e envolvente."
      /><br /><br />

      <h2>Exercicio13</h2>
      <Exercicio13 nome = "Mary"
      id = "mellacer"
      email = "marylacerda583@gmail.com"
      tel = "(11) 9 9999-9999"
      etaria = "18 a 64 anos"
      /><br /><br />

      <h2>Exercicio14</h2>
      <Exercicio14 titulo="A Busca pela Verdade" 
      autor="Platão" 
      conteudo="A opinião é algo intermediário entre o conhecimento e a ignorância." 
      /><br /><br />

      <h2>Exercicio15</h2>
      <Exercicio15 autor = "José" texto = "Parabéns pelo conteúdo, ajudou bastante." />
      <Exercicio15 autor = "Verônica" texto = "Ótimo post, gostei muito!" />
      <Exercicio15 autor = "Kauan" texto = "Achei bem interessante a explicação." />
      <br /><br />

      <h2>Exercicio16</h2>
      <Exercicio16 src = "https://i.pinimg.com/1200x/4d/ff/95/4dff95522feb7ea8241e6847903111cd.jpg" alt = "flor annalisa" 
      nome = "Annalisa"
      descricao = "A flor associada ao nome Annalisa (mais especificamente à variedade Rosa 'Annalisa') é uma planta de beleza clássica e delicada"      
      /><br /><br />

      <h2>Exercicio17</h2>
      <Exercicio17 dados = {frutas} /><br /><br />

      <h2>Exercicio18</h2>
      <Exercicio18 nome = "Mary"
      nota = "9"
      /><br /><br />

      <h2>Exercicio19</h2>
      <Exercicio19 menu = {navbar} /><br /><br />

      <h2>Exercicio20</h2>
      <Exercicio20 
      titulo = "Universo Pokémon"
      conteudo = "Bem-vindo ao Universo Pokémon, um espaço dedicado aos treinadores que amam explorar novas regiões, capturar Pokémon raros e viver grandes aventuras. Aqui você encontrará curiosidades, informações sobre diferentes tipos de Pokémon, batalhas épicas, evoluções e muito mais. Prepare sua Pokédex e embarque nessa jornada para se tornar um verdadeiro Mestre Pokémon!"
      direitos = "© 2026 Universo Pokémon — Todos os direitos reservados."
      /><br /><br />
    </>
  )
}

export default App