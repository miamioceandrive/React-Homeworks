import { useContext } from 'react'
import { LanguageContext } from '../../context/LanguageContext'
import './LanguageSwitcher.css'

function LanguageSwitcher() {
  const { language, toggleLanguage } = useContext(LanguageContext)

  return (
    <button className="language-switcher" onClick={toggleLanguage}>
      {language === 'en' ? 'Switch language' : 'Сменить язык'}
    </button>
  )
}

export default LanguageSwitcher
