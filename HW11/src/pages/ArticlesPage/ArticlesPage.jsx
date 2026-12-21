import { Link } from 'react-router-dom'
import { articles } from '../../data/articles'
import styles from './ArticlesPage.module.css'

function ArticlesPage() {
  return (
    <section className={styles.articles}>
      <h1 className={styles.title}>Статьи</h1>
      <ul className={styles.list}>
        {articles.map((article) => (
          <li key={article.id} className={styles.item}>
            <Link className={styles.link} to={`/articles/${article.id}`}>
              {article.title}
            </Link>
            <p className={styles.preview}>{article.preview}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ArticlesPage
