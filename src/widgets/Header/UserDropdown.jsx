import styles from './UserDropdown.module.scss';
import {useEffect, useRef, useState} from "react";
import {
  selectIsAdmin,
  selectIsManager,
  useAuthStore
} from "@/entities/user/model/index.js";
import kotekImage from '../../shared/assets/images/sakura.jpg';
import useOutsideClick from "@/shared/hooks/useOutsideClick.js";

const UserDropdown = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const dropdownRef = useRef(null);

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const isManager = useAuthStore((state) => selectIsManager(state) || selectIsAdmin(state));

  useOutsideClick(dropdownRef, isExpanded, () => setIsExpanded(false));

  const onClick = () => {
    setIsExpanded(!isExpanded);
  }

  const onExitButtonClick = () => {
    logout();
  }

  return (
    <div className={styles.dropdownWrapper} ref={dropdownRef}>
      <button
        className={`${styles.personBtn} ${isExpanded ? styles.isExpanded : ''}`}
        onClick={onClick}
        aria-expanded={isExpanded}
        title='Профиль'
      >
        <img
          src={kotekImage}
          alt="avatar"
          className={styles.personImage}
        />
      </button>


      <div className={`${styles.dropdownMenu} ${isExpanded ? styles.isExpanded : ''}`} aria-hidden={!isExpanded}>
        <div className={styles.userInfo}>
          <p className={styles.userName}>{user?.email || 'Пользователь'}</p>
          <p className={styles.userRole}>{`Должность: ${user?.authorities?.join(', ')}`}</p>
        </div>
        <hr className={styles.divider}/>
        <ul className={styles.actionsList}>
          <li className={styles.actionItem}>
            <button className={styles.settingsButton}>Настройки</button>
          </li>
          <li className={styles.actionItem}>
            <button
              className={styles.exitButton}
              onClick={onExitButtonClick}
            >Выйти
            </button>
          </li>
        </ul>
      </div>

    </div>
  )
}

export default UserDropdown;