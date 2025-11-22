import './App.css';
import Header from './features/components/Header/Header';
import useNews from './shared/hooks/useNews';
import { NewsFeed } from './features/widgets/NewsFeed/NewsFeed';

function App() {
  const news = useNews();

  const { articles, loading, error, selectedSource, setSelectedSource, searchTerm, setSearchTerm } =
    news;

  return (
    <div>
      <Header
        selectedSource={selectedSource}
        setSelectedSource={setSelectedSource}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {loading && <div>Завантаження новин...</div>}
      {error && <div>Помилка: {error}</div>}

      {!loading && searchTerm && (
        <h2 style={{ textAlign: 'center' }}>Результати пошуку для: "{searchTerm}"</h2>
      )}

      {!loading && !error && <NewsFeed articles={articles} />}
    </div>
  );
}

export default App;
