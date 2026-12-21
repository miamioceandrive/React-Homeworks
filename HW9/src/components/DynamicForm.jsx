import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import styles from './DynamicForm.module.css'

const MIN_LENGTH = 5

function DynamicForm() {
  const [submittedData, setSubmittedData] = useState(null)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onChange' })

  const firstField = watch('firstField', '')
  const isSecondFieldVisible = firstField.trim().length >= MIN_LENGTH

  const onSubmit = (data) => {
    setSubmittedData(data)
    reset()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="firstField">
          First Field
        </label>
        <input
          id="firstField"
          className={
            errors.firstField
              ? `${styles.input} ${styles.inputError}`
              : styles.input
          }
          {...register('firstField', {
            required: 'Это поле обязательно',
            validate: (value) =>
              value.trim().length >= MIN_LENGTH ||
              `Минимум ${MIN_LENGTH} символов`,
          })}
        />
        {errors.firstField && (
          <p className={styles.error}>{errors.firstField.message}</p>
        )}
      </div>

      {isSecondFieldVisible && (
        <div className={styles.field}>
          <label className={styles.label} htmlFor="secondField">
            Second Field
          </label>
          <input
            id="secondField"
            className={
              errors.secondField
                ? `${styles.input} ${styles.inputError}`
                : styles.input
            }
            {...register('secondField', {
              required: 'Это поле обязательно',
            })}
          />
          {errors.secondField && (
            <p className={styles.error}>{errors.secondField.message}</p>
          )}
        </div>
      )}

      <button className={styles.button} type="submit">
        Submit
      </button>

      {submittedData && (
        <div className={styles.result}>
          <p className={styles.resultTitle}>Форма отправлена</p>
          <p className={styles.resultText}>
            First Field: {submittedData.firstField}
          </p>
          <p className={styles.resultText}>
            Second Field: {submittedData.secondField}
          </p>
        </div>
      )}
    </form>
  )
}

export default DynamicForm
