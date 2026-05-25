function Card({ children }) {
  return (
    <div style={{ border: '2px solid black', padding: '20px' }}>
      {children}
    </div>
  )
}

export default function Exercicio21() {
  return (
    <Card>
      <h2>Título</h2>
      <p>Texto dentro do card</p>
    </Card>
  )
}