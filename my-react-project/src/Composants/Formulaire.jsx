import { useState } from 'react'
function Formulaire() {
    const [nom, setNom] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        alert(`Bonjour, ${nom} !`)
        setNom('')
    }
  return (

    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Entrez votre nom"
        />
        <button type="submit">Soumettre</button>
      </form>
    </div>
  )
}

export default Formulaire
