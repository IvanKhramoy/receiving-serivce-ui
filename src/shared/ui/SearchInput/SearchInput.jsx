import styles from './SearchInput.module.scss';

const SearchInput = (props) => {
  const {
    value, onInput, placeholder = 'Поиск...', maxLength
  } = props

  const handleSubmit = (event) => {
    event.preventDefault();
  }

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.searchInput}
        value = {value ?? ''}
        placeholder={placeholder}
        maxLength={maxLength}
        onInput = {onInput}
      />
    </form>
  )
}

export default SearchInput;