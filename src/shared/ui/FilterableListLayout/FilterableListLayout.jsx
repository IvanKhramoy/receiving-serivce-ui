import styles from './FilterableListLayout.module.scss';

const FilterableListLayout = (props) => {
  const  { toolbar, filtersSlot, children } = props

  return (
    <div className={styles.page}>
      {toolbar}
      <div className={styles.body}>
        <aside className={styles.sidebar}>{filtersSlot}</aside>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
}

export default FilterableListLayout;