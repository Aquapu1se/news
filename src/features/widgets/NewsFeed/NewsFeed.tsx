import React from 'react';
import NewsItem from '../../components/NewsItem/NewsItem';
import { Article } from '../../../shared/types/types';

interface NewsFeedProps {
  articles: Article[];
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ articles }) => {
  return (
    <div className="news__container">
      {articles.length > 0 ? (
        articles.map((article) => <NewsItem article={article} key={article.url} />)
      ) : (
        <p>Новин не знайдено.</p>
      )}
    </div>
  );
};
