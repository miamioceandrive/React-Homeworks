import Filter from './components/Filter'
import UserList from './components/UserList'
import styles from './styles/App.module.css'

function App() {
  return (
    <main className={styles.app}>
      <div className={styles.container}>
        <h1 className={styles.title}>User List</h1>
        <Filter />
        <UserList />
      </div>
    </main>
  )
}

export default App
