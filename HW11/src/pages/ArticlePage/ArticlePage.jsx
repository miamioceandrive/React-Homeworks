import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { articles } from '../../data/articles'
import styles from './ArticlePage.module.css'

function ArticlePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const article = articles.find((item) => item.id === Number(id))

  if (!article) {
    return (
      <section className={styles.article}>
        <h1 className={styles.title}>Статья не найдена</h1>
        <button className={styles.button} onClick={() => navigate('/articles')}>
          К списку статей
        </button>
      </section>
    )
  }

  return (
    <section className={styles.article}>
      <h1 className={styles.title}>{article.title}</h1>
      <p className={styles.content}>{article.content}</p>
      <p className={styles.path}>Текущий путь: {location.pathname}</p>
      <button className={styles.button} onClick={() => navigate(-1)}>
        Назад
      </button>
    </section>
  )
}

export default ArticlePage
