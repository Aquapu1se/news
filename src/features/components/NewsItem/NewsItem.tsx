import React from 'react';
import styles from './NewsItem.module.css';
import { Article } from '../../../shared/types/types';

interface NewsItemProps {
  article: Article;
}

const NewsItem: React.FC<NewsItemProps> = ({ article }) => {
  return (
    <article key={article.url} className={styles.news__article}>
      {article.urlToImage && <img src={article.urlToImage} alt={article.title} />}
      <h2>{article.title}</h2>
      <p>{article.description}</p>
      <a href={article.url} target="_blank" rel="noopener noreferrer">
        Читати повністю
      </a>
    </article>
  );
};

export default NewsItem;
