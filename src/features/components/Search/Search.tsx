import React from 'react';
import styles from './Search.module.css';

interface SearchProps {
  handleSearchSubmit: (e: React.FormEvent) => void;
  localSearch: string;
  setLocalSearch: (value: string) => void;
}

const Search: React.FC<SearchProps> = ({ handleSearchSubmit, localSearch, setLocalSearch }) => {
  return (
    <form className={styles.search__form} onSubmit={handleSearchSubmit}>
      <input
        type="text"
        placeholder="Пошук за ключовим словом..."
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
        className={styles.search__input}
      />
      <button type="submit" className={styles.search__button}>
        Пошук
      </button>
    </form>
  );
};

export default Search;
