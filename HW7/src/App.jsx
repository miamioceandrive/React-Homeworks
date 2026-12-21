import LanguageProvider from './context/LanguageProvider'
import Main from './components/Main/Main'

function App() {
  return (
    <LanguageProvider>
      <main className="app">
        <Main />
      </main>
    </LanguageProvider>
  )
}

export default App
