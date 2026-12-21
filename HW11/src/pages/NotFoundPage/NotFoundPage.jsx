import { Link } from 'react-router-dom'
import styles from './NotFoundPage.module.css'

function NotFoundPage() {
  return (
    <section className={styles.notFound}>
      <h1 className={styles.title}>404</h1>
      <p className={styles.text}>Такой страницы нет</p>
      <Link className={styles.link} to="/">
        На главную
      </Link>
    </section>
  )
}

export default NotFoundPage
