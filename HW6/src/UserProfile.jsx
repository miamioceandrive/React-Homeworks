import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styles from './UserProfile.module.css'

const API_URL = 'https://randomuser.me/api/?nat=us,gb,dk,no'

function UserProfile() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  const fetchUser = async () => {
    try {
      const response = await axios.get(API_URL)
      setUser(response.data.results[0])
      setError('')
    } catch {
      setError('Не удалось загрузить пользователя')
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  if (error) {
    return (
      <div className={styles.card}>
        <p className={styles.error}>{error}</p>
        <button className={styles.button} onClick={fetchUser}>
          Попробовать снова
        </button>
      </div>
    )
  }

  if (!user) {
    return <p className={styles.message}>Loading...</p>
  }

  return (
    <div className={styles.card}>
      <img
        className={styles.avatar}
        src={user.picture.large}
        alt={`${user.name.first} ${user.name.last}`}
      />
      <h2 className={styles.name}>
        {user.name.first} {user.name.last}
      </h2>
      <p className={styles.info}>Email: {user.email}</p>
      <p className={styles.info}>Phone: {user.phone}</p>
      <button className={styles.button} onClick={fetchUser}>
        Load New User
      </button>
    </div>
  )
}

export default UserProfile
