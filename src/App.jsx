import Counter from './components/Counter.jsx'
import CounterButton from './components/CounterButton.jsx'
import CounterValue from './components/CounterValue.jsx'
import Navbar from './components/Navbar.jsx'
import Posts from './components/Posts.jsx'

function App() {

  return (
    <>
      <h1>Zustand</h1>
      <Counter />
      <CounterValue />
      <CounterButton />
      <Navbar />
      <Posts />
    </>
  )
}

export default App
