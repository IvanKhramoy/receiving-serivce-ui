import UserDropdown from "@/widgets/Header/UserDropdown";
import styles from './Header.module.scss';

export const HomeHeader = () => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <h1 className={styles.title}>PizdetsSolutions</h1>
        <div className={styles.actions}>
          <UserDropdown/>
        </div>
      </div>
    </header>
  )
}