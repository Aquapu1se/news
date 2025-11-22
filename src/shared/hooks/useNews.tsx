import { useState, useEffect } from 'react';
import { Article } from '../types/types';
import { useDebounce } from './useDebounce';

interface UseNewsReturn {
  articles: Article[];
  loading: boolean;
  error: string | null;
  selectedSource: string | null;
  setSelectedSource: (source: string | null) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const useNews = (): UseNewsReturn => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const debouncedSearch = useDebounce(searchTerm, 500);

  const API_KEY = '28372f7e9eec478eb77336331a63433b';

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    let API_URL = '';

    if (debouncedSearch) {
      const encodedSearch = encodeURIComponent(debouncedSearch);
      API_URL = `https://newsapi.org/v2/everything?q=${encodedSearch}&apiKey=${API_KEY}`;
    } else {
      if (selectedSource) {
        API_URL = `https://newsapi.org/v2/top-headlines?sources=${selectedSource}&apiKey=${API_KEY}`;
      } else {
        API_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;
      }
    }

    const fetchNews = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_URL, { signal });

        if (!response.ok) throw new Error(`Помилка HTTP: ${response.status}`);

        const data = await response.json();

        if (data.status === 'ok') {
          setArticles(data.articles);
        } else {
          throw new Error(data.message || 'Не вдалося отримати дані');
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;

        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Невідома помилка');
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      controller.abort();
    };
  }, [selectedSource, debouncedSearch, API_KEY]);

  return {
    articles,
    loading,
    error,
    selectedSource,
    setSelectedSource,
    searchTerm,
    setSearchTerm,
  };
};

export default useNews;
