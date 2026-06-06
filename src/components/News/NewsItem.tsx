interface NewsItemProps {
  icon: string;
  text: string;
  link: string;
}

/**
 * Элемент списка новостей.
 */
export const NewsItem = ({
  icon,
  text,
  link,
}: NewsItemProps) => {
  return (
    <li>
      {icon}{' '}
      <a href={link}>{text}</a>
    </li>
  );
};