import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'
import ArticlesPage from './pages/ArticlesPage/ArticlesPage'
import ArticlePage from './pages/ArticlePage/ArticlePage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import styles from './App.module.css'

const getLinkClass = ({ isActive }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link

function App() {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <header className={styles.header}>
          <Link className={styles.logo} to="/">
            My Blog
          </Link>
          <nav className={styles.nav}>
            <NavLink className={getLinkClass} to="/" end>
              Главная
            </NavLink>
            <NavLink className={getLinkClass} to="/articles">
              Статьи
            </NavLink>
          </nav>
        </header>
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/articles/:id" element={<ArticlePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
