import {useEffect} from "react";
import styles from './FilterDrawer.module.scss';

const FilterDrawer = (props) => {
  const {onClose, children} = props;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = ''; //срабатывает автоматически, когда FilterDrawer закрывается (размонтируется), и возвращает скролл страницы обратно.
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
    >
      <div
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
      > {/** stop - чтобы закрывалось при клике по фону, но не закрывалось при клике по фильтрам **/}
        <button
          type='button'
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Закрыть"
        >X
        </button>
        {children}
      </div>
    </div>
  )
}

export default FilterDrawer;