import { useState } from 'react'
import './App.css'

function App() {

  const [curtidas, setCurtidas] = useState(0)

  function like() {
    setCurtidas(curtidas + 1)
  }

  function dislike() {
    if (curtidas > 0) {
      setCurtidas(curtidas - 1)
    }
  }

  function zerar() {
    setCurtidas(0)
  }

  return (
    <div className='container'>
      <h1>Deixe sua curtida 💖</h1>
      <p>Curtidas: {curtidas}</p>

      <div className='btns'>
        <button onClick={like}>Like</button>
        <button onClick={zerar}>Zerar</button>
        <button onClick={dislike}>Dislike</button>
      </div>
    </div>
  )
}

export default App
