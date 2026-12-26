import {useState, useEffect} from "react";
import {useSearchParams} from "react-router-dom";
import {useQuery, keepPreviousData} from "@tanstack/react-query";
import {fetchAsns, ASN_SORT_OPTIONS, ASN_FILTER_FIELDS, AsnCard} from "@/entities/asn";
import Toolbar from "@/shared/ui/Toolbar/Toolbar.jsx";
import FilterableListLayout from "@/shared/ui/FilterableListLayout/index.js";
import FilterDrawer from "@/shared/ui/FilterDrawer/index.js";
import FiltersPanel from "@/shared/ui/FiltersPanel/index.js";
import useDebouncedValue from "@/shared/hooks/useDebouncedValue.js";
import SortDropdown from "@/shared/ui/SortDropdown/index.js";
import SearchInput from "@/shared/ui/SearchInput/index.js";
import filtersIcon from '@/shared/assets/icons/filter-icon.svg';
import styles from './AsnListPage.module.scss';

const DEFAULT_SORT = 'arrivalTimeline.expected,desc';
const AsnListPage = () => {
  // const [searchQuery, setSearchQuery] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // локальынй стейт
  const [searchInput, setSearchInput] = useState(searchParams.get('vendor') ?? '');
  const debouncedSearch = useDebouncedValue(searchInput, 400);

  // const [expandedCardId, setExpandedCardId] = useState(null);
  const sort = searchParams.get('sort') ?? DEFAULT_SORT;
  const vendor = searchParams.get('vendor') ?? '';
  const status = searchParams.get('status') ?? '';
  const fromDate = searchParams.get('from_date') ?? '';
  const toDate = searchParams.get('to_date') ?? '';
  const page = Math.max(0, Number(searchParams.get('page') || 0));

  const updateParam = (key, value) => {
    setSearchParams((prev) => {
      const updated = new URLSearchParams(prev); // URLSP встроен в бразуер (vanilla JS).
      // на входе:
      // - строка ('?status=ARRIVED&page=2')
      // - объект ({ status: 'ARRIVED', page: '2' })
      // - другой экземпляр URLSP (prev)

      if (value) {
        updated.set(key, value);
      } else { // если например пустая строка "", null или undef., `то параметр в url не нужен
        updated.delete(key);
      }
      updated.delete('page'); // чтобы с новыми фильтрами был переход на начлаьную страницу, а не оставался но старой пустой
      return updated;
    } , { replace: true })
  }

  const handlePageChange = (nextPage) => {
    setSearchParams((prev) => {
      const updated = new URLSearchParams(prev);
      if (nextPage > 0) {
        updated.set('page', String(nextPage));
      } else {
        updated.delete('page');
      }
      return updated;
    }, { replace: true })
  }

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchParams({}, { replace: true });
  }

  useEffect(() => {
    const currentVendor = searchParams.get('vendor') ?? '';
    if (debouncedSearch === currentVendor) return;
    updateParam('vendor', debouncedSearch);
  }, [debouncedSearch]);

  const filterValues = {status, from_date: fromDate, to_date: toDate};

  const {data, isLoading, isError, isFetching, refetch} = useQuery({
    queryKey: ['asns', {sort, vendor, status, fromDate, toDate, page}],
    queryFn: () => fetchAsns({page, size: 3, sort, vendor, status, fromDate, toDate}),
    placeholderData: keepPreviousData,
  })

  const  hasActiveFilters = Boolean(status || fromDate || toDate || vendor)

  const asns = data?.content ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <div className={`container ${styles.asnsContainer}`}>
      <FilterableListLayout toolbar={
        <Toolbar
          sortSlot={
            <SortDropdown
              options={ASN_SORT_OPTIONS}
              value={sort}
              onChange={(value) => updateParam('sort', value)}
            />
          }
          searchSlot={
          <SearchInput
            value={searchInput}
            onInput={(e) => setSearchInput(e.target.value)}
          />
          }
          filterSlot={
            <button
              type="button"
              className={styles.filterButton}
              onClick={() => setIsFilterOpen(true)}
            >
              <img
                className={styles.filterIcon}
                src={filtersIcon}
                alt=""
              />
            </button>
          }
        />
      }
      filtersSlot={
        <div className={styles.sidebarFilters}>
          <FiltersPanel
            fields={ASN_FILTER_FIELDS}
            values={filterValues}
            onChange={updateParam}
            onReset={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>
      }
      >
        {isLoading ? (
          <div className={styles.stateMessage}>Загрузка поставок...</div>
        ) : isError ? (
          <div className={styles.stateMessage}>
            <p>Не удалось загрузить поставки</p>
            <button type="button" onClick={() => refetch()}>Повторить</button>
          </div>
        ) : asns.length === 0 ? (
          <div className={styles.stateMessage}>
            <p>Поставки по заданным фильтрам не найдены.</p>
            <button type="button" onClick={handleResetFilters}>
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className={isFetching ? styles.listFetching : undefined}>
            <ul className={styles.asnList}>
              {asns.map((asn) => (
                <li key={asn.id}>
                  <AsnCard asn={asn}/>
                </li>
              ))}
            </ul>

            {totalPages > 1 && (
              <div className={styles.pagination}>
                <button
                  type="button"
                  disabled={page === 0}
                  onClick={() => handlePageChange(page-1)}
                >
                  Назад
                </button>
                <span>Страница {page + 1} / {totalPages}</span>
                <button
                  type="button"
                  disabled={page + 1 >= totalPages}
                  onClick={() => handlePageChange(page + 1)}
                >
                  Вперед
                </button>
              </div>
            )}
          </div>
        )}
      </FilterableListLayout>

      {isFilterOpen && (
        <FilterDrawer onClose={() => setIsFilterOpen(false)}>
          <FiltersPanel
            fields={ASN_FILTER_FIELDS}
            values={filterValues}
            onChange={updateParam}
            onReset={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </FilterDrawer>
      )}
    </div>
  )
}

// что таоке refetch и откуда берется
// как работате каждая функция
// const asns = data?.content ?? [];
// const totalPages = data?.totalPages ?? 0;

export default AsnListPage;