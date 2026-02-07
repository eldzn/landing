import SectionTitle from '../SectionTitle/SectionTitle'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faComments, faSearch, faCogs, faClock } from '@fortawesome/free-solid-svg-icons'

const advantages = [
  {
    icon: faComments,
    title: 'Прямой диалог',
    description: 'Вы общаетесь напрямую с теми, кто отвечает за производство. Никаких лишних менеджеров и пустых обещаний.'
  },
  {
    icon: faSearch,
    title: 'Внимание к деталям',
    description: 'Работаем как по типовым проектам, так и по индивидуальным чертежам заказчика с максимальной точностью.'
  },
  {
    icon: faCogs,
    title: 'Соблюдение технологий',
    description: 'Используем только сертифицированный металлопрокат и проверенные расходные материалы.'
  },
  {
    icon: faClock,
    title: 'Реальные сроки',
    description: 'Мы беремся за работу только тогда, когда уверены, что сдадим её вовремя без задержек.'
  }
]

export default function Advantages() {
  return (
    <section className="advantages">
      <div className="container">
        <SectionTitle 
          title="Наши преимущества" 
          subtitle="Почему выбирают нас"
        />
        
        <div className="advantages-grid">
          {advantages.map((advantage, index) => (
            <div key={index} className="advantage-card">
              <div className="advantage-icon">
                <FontAwesomeIcon icon={advantage.icon} size="3x" />
              </div>
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}