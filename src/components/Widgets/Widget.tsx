interface WidgetProps {
  title: string;
  content: string;
}

/**
 * Универсальная информационная карточка.
 */
export const Widget = ({
  title,
  content,
}: WidgetProps) => {
  return (
    <article>
      <h3>{title}</h3>
      <p>{content}</p>
    </article>
  );
};