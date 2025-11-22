import React, { useState } from 'react';
import styles from './Header.module.css';
import Search from '../Search/Search'; // Переконайтеся, що шлях вірний

interface SourceOption {
  key: string;
  name: string;
}

interface HeaderProps {
  selectedSource: string | null;
  setSelectedSource: (source: string | null) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const SOURCES: SourceOption[] = [
  { key: 'cnn', name: 'CNN' },
  { key: 'politico', name: 'Politico' },
  { key: 'associated-press', name: 'Associated Press' },
  { key: 'the-verge', name: 'The Verge' },
  { key: 'bbc-news', name: 'BBC News' },
];

const Header: React.FC<HeaderProps> = ({
  selectedSource,
  setSelectedSource,
  searchTerm,
  setSearchTerm,
}) => {
  const [localSearch, setLocalSearch] = useState<string>(searchTerm);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(localSearch);
    setSelectedSource(null);
  };

  // 4. Типізуємо аргумент (string | null)
  const handleSourceClick = (sourceKey: string | null) => {
    setSelectedSource(sourceKey);
    setSearchTerm('');
    setLocalSearch('');
  };

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Останні новини</h1>

      <div className={styles.wrapper}>
        <nav className={styles.nav}>
          <ul>
            <li
              className={`${styles.item} ${!selectedSource && !searchTerm ? styles.active : ''}`}
              onClick={() => handleSourceClick(null)}>
              Всі джерела
            </li>

            {SOURCES.map((source) => (
              <li
                key={source.key}
                className={`${styles.item} ${selectedSource === source.key ? styles.active : ''}`}
                onClick={() => handleSourceClick(source.key)}>
                {source.name}
              </li>
            ))}
          </ul>
        </nav>

        <Search
          handleSearchSubmit={handleSearchSubmit}
          localSearch={localSearch}
          setLocalSearch={setLocalSearch}
        />
      </div>
    </header>
  );
};

export default Header;
