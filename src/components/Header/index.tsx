import styles from './styles.module.css'
import logo from '../../assets/logo.png'

export function Header() {
  return (
    <div className={styles.logo}>
      <img src={logo} alt="Adivinhe" className={styles.logoImage}/>
    </div>
  )
}
