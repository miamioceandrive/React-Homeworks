import { useContext } from 'react'
import { LanguageContext } from '../../context/LanguageContext'
import './LanguageText.css'

const texts = {
  en: 'English language was chosen',
  ru: 'Выбран русский язык',
}

function LanguageText() {
  const { language } = useContext(LanguageContext)

  return <h1 className="language-text">{texts[language]}</h1>
}

export default LanguageText
