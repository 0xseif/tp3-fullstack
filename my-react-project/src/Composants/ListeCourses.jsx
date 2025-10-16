import { useState } from 'react'

function ListeCourses() {
    const [courses, setCourses] = useState([])
    const [nouveau, setNouveau] = useState('')

    function ajouterArticle() {
        const valeur = nouveau.trim()
        if (!valeur) return
        setCourses(prev => [...prev, valeur])
        setNouveau('')
    }

  return (
    <div>
       <form onSubmit={(e) => { e.preventDefault(); ajouterArticle(); }}>
        <input
          type="text"
          placeholder="Ajouter un article"
          value={nouveau}
          onChange={(e) => setNouveau(e.target.value)}
        />
        <button type="submit">Ajouter un article</button>
      </form>
      <h2>Liste des courses</h2>
      <ul>
        {courses.map((course, index) => (
          <li key={index}>{course}</li>
        ))}
      </ul>
    </div>
  )
}

export default ListeCourses