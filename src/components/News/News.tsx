import { NewsItem } from './NewsItem';

/**
 * Компонент блока новостей.
 */
export const News = () => {
  const news = [
    {
      icon: '📰',
      text: 'Новость 1',
      link: '#',
    },
    {
      icon: '📰',
      text: 'Новость 2',
      link: '#',
    },
    {
      icon: '📰',
      text: 'Новость 3',
      link: '#',
    },
  ];

  return (
    <section>
      <ul>
        {news.map((item) => (
          <NewsItem
            key={item.text}
            icon={item.icon}
            text={item.text}
            link={item.link}
          />
        ))}
      </ul>
    </section>
  );
};