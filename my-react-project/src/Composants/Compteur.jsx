import {useState} from 'react'

function Compteur() {
  const [count, setCount] = useState(0)
  function Incrementer() {
    setCount(count + 1)
  }
  function decrementer() {
    setCount(count - 1)
  }

  return (
    <div>
      <h2>Compteur : {count}</h2>
      <button onClick={Incrementer}>Incrémenter</button>
      <button onClick={decrementer}>Décrémenter</button>
    </div>

  )
}

export default Compteur
