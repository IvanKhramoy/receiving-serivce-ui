import styles from './FiltersPanel.module.scss';

const FiltersPanel = (props) => {
  const {fields, values, onChange, onReset, hasActiveFilters} = props;

  return (
    <div className={styles.panel}>
      {fields.map((field) => (
        <div className={styles.group} key={field.name ?? field.fromName}>
          <span className={styles.groupTitle}>{field.label}</span>
          {field.type === 'select' && (
            <select
              className={styles.select}
              value={values[field.name] ?? ''}
              onChange={(e) => onChange(field.name, e.target.value)}
            >
              <option value="">Все</option>
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          )}
          {field.type === 'dateRange' && (
            <div className={styles.dateRange}>
              <input
                type="date"
                className={styles.dateInput}
                value={values[field.fromName] ?? ''}
                onChange={(e) => onChange(field.fromName, e.target.value)}
              />
              <input
                className={styles.dateInput}
                type="date"
                value={values[field.toName] ?? ''}
                onChange={(e) => onChange(field.toName, e.target.value)}
              />
            </div>
          )}
        </div>
      ))}

      {onReset && hasActiveFilters && (
        <button className={styles.resetButton} type="button" onClick={onReset}>
          Сбросить фильтры
        </button>
      )}
    </div>
  )
}

export default FiltersPanel;