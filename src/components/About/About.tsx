import SectionTitle from '../SectionTitle/SectionTitle'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <SectionTitle 
          title="О нашей компании" 
        />
        
        <div className="about-content">
          <div className="about-text">
            <h3>Команда профессионалов своего дела</h3>
            <p>
              Мы — небольшое, активно развивающееся производство металлоконструкций. 
              Наша компания образована командой технических специалистов, которые решили 
              создать современный цех с понятными процессами и ответственным отношением к делу.
            </p>
            <p>
              Мы не стремимся к масштабам огромных заводов, что позволяет нам уделять 
              максимум внимания каждому заказу. Для нас важно, чтобы клиент вернулся к нам 
              снова, поэтому качество шва и точность размеров для нас — вопрос репутации.
            </p>
            <p>
              Наш подход основан на прозрачности, качестве и индивидуальном внимании 
              к каждому проекту.
            </p>
          </div>
          
          <div className="about-image">
            <img 
              src="/images/production.jpg" 
              alt="Производство металлоконструкций" 
              className="image-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}