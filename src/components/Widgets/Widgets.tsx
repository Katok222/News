import { Widget } from './Widget';

/**
 * Контейнер информационных виджетов.
 */
export const Widgets = () => {
  const widgets = [
    {
      title: 'Погода',
      content: '+17°, утром +17',
    },
    {
      title: 'Посещаемое',
      content: 'Недвижимость, Маркет',
    },
    {
      title: 'Карта Германии',
      content: 'Расписания',
    },
    {
      title: 'Телепрограмма',
      content: '02:00 ТНТ',
    },
    {
      title: 'Эфир',
      content: 'Управление как искусство',
    },
  ];

  return (
    <section>
      {widgets.map((widget) => (
        <Widget
          key={widget.title}
          title={widget.title}
          content={widget.content}
        />
      ))}
    </section>
  );
};