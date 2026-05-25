import { useState } from 'react'
import './App.css'

export default function App() {

  const [nome, setNome] = useState("")

  function recebeNome(event) {
    setNome(event.target.value)
  }

  return (
    <div className="container">
      <h1>Bem-vindo 💜</h1>
      <input type="text" placeholder='Digite seu nome' onChange={recebeNome}/>
      {nome === "" ? (
        <p>Como você se chama? 💙</p>
      ) : (
        <p>Olá, {nome}! Seja bem-vindo(a) 💜</p>
      )}
    </div>
  )
}
