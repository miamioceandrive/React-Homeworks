import React, { useRef, useEffect } from 'react'

function ValueDisplay({ value }) {
  const previousValue = useRef('')

  useEffect(() => {
    previousValue.current = value
  }, [value])

  return (
    <div className="values">
      <p className="values__item">
        Current Value: <span className="values__text">{value || '—'}</span>
      </p>
      <p className="values__item">
        Previous Value:{' '}
        <span className="values__text">{previousValue.current || '—'}</span>
      </p>
    </div>
  )
}

export default ValueDisplay
