import styles from '@/styles/Pagination.module.css'


function Pagination({ page, setPage }) {
  const previousHandler = () => {
    if (page <= 1) return;
    setPage((page) => page - 1);
  };
  const nextHandler = () => {
    if (page >= 6) return;
    setPage((page) => page + 1);
  };
  return (
    <div className={styles.pagination}>
      <button
        onClick={nextHandler}
        className={page === 6 ? styles.disabled : null}
      >▶</button>
      <p className={page === 6 ? styles.selected : null}>6</p>
      <p className={page === 5 ? styles.selected : null}>5</p>

      {page > 2 && page < 5 && (
        <>
          <span>...</span>
          <p className={page === page ? styles.selected : null}>{page}</p>
        </>
      )}
      <span>...</span>
      <p className={page === 2 ? styles.selected : null}>2</p>
      <p className={page === 1 ? styles.selected : null}>1</p>
      <button
        onClick={previousHandler}
        className={page === 1 ? styles.disabled : null}
      >
        ◀
      </button>
    </div>
  );
}

export default Pagination;
