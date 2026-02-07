import SectionTitle from '../SectionTitle/SectionTitle'

const steps = [
  {
    number: 1,
    title: 'Прием заявки',
    description: 'Изучаем чертежи, техническое задание, уточняем все нюансы и детали будущего изделия.'
  },
  {
    number: 2,
    title: 'Расчет стоимости',
    description: 'Даем честную и прозрачную стоимость без последующих «сюрпризов» в процессе работы.'
  },
  {
    number: 3,
    title: 'Изготовление',
    description: 'Ведем производство в соответствии с чертежами и нормами сварки с постоянным контролем качества.'
  },
  {
    number: 4,
    title: 'Отгрузка',
    description: 'Вы получаете готовое изделие точно в оговоренный срок с полным комплектом документации.'
  }
]

export default function Process() {
  return (
    <section className="process" id="process"> {/* ДОБАВЛЕН ID */}
      <div className="container">
        <SectionTitle 
          title="Наш подход к работе" 
          subtitle="Четыре этапа к идеальному результату"
        />
        
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}