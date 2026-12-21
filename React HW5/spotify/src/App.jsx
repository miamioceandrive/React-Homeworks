import Logo from './components/Logo.jsx'
import SignIn from './components/SignIn.jsx'
import './App.css'

function App() {
  return (
    <div className="page">
      <header className="page__header">
        <Logo />
      </header>
      <main className="page__main">
        <h1 className="page__title">Life is wasted on the living</h1>
        <SignIn />
      </main>
    </div>
  )
}

export default App
