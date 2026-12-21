import { useNavigate } from 'react-router-dom'
import styles from './HomePage.module.css'

function HomePage() {
  const navigate = useNavigate()

  return (
    <section className={styles.home}>
      <h1 className={styles.title}>Добро пожаловать в блог</h1>
      <p className={styles.text}>
        Здесь собраны короткие статьи про React. Переходите в раздел статей,
        чтобы почитать.
      </p>
      <button className={styles.button} onClick={() => navigate('/articles')}>
        К статьям
      </button>
    </section>
  )
}

export default HomePage
