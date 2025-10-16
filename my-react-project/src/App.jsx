
import './App.css'
import Bienvenue from './composants/Bienvenue'
import Compteur from './composants/Compteur'
import Formulaire from './Composants/Formulaire'
import ListeCourses from './Composants/ListeCourses'
function App() {
  return (
    <div>
      <h2>Exercice 1</h2>
      <Bienvenue name="Sayf"/>
      <h2>Exercice 2</h2>
      <Compteur/>
      <h2>Exercice 3</h2>
      <Formulaire/>
      <h2>Exercice 4</h2>
      <ListeCourses/>
    </div>
  )
}

export default App
