import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styles from './CatImage.module.css'

const API_URL = 'https://api.thecatapi.com/v1/images/search'

function CatImage() {
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')

  const fetchImage = async () => {
    try {
      const response = await axios.get(API_URL)
      setImageUrl(response.data[0].url)
      setError('')
    } catch {
      setError('Не удалось загрузить картинку')
    }
  }

  useEffect(() => {
    fetchImage()
  }, [])

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Random Cat Image</h1>
      {error && <p className={styles.error}>{error}</p>}
      {!error && !imageUrl && <p className={styles.message}>Loading...</p>}
      {!error && imageUrl && (
        <img className={styles.image} src={imageUrl} alt="Random cat" />
      )}
      <button className={styles.button} onClick={fetchImage}>
        Load New Image
      </button>
    </div>
  )
}

export default CatImage
