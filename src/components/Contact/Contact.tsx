export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-header">
          <h2>Свяжитесь с нами</h2>
          <p>
            Мы будем рады стать вашим надежным подрядчиком. Присылайте ваши чертежи 
            для предварительного расчета стоимости.
          </p>
        </div>
        
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon-box">
              <img src="/icons/phone.png" alt="Телефон" />
            </div>
            <h3>Телефон</h3>
            <p>Свяжитесь с нами по телефону для консультации</p>
            <div className="contact-links">
              <a href="tel:+79501164745" className="contact-link">
                +7 (950) 116-47-45
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon-box">
              <img src="/icons/telegram.png" alt="Telegram" />
            </div>
            <h3>Telegram</h3>
            <p>Напишите нам в мессенджер или отправьте чертежи</p>
            <div className="contact-links">
              <a href="https://t.me/metal_secure" className="contact-link telegram-link" target="_blank" rel="noopener noreferrer">
                 @MetalSecure
              </a>
            </div>
          </div>
          
          <div className="contact-card contact-address">
            <div className="contact-icon-box">
              <img src="/icons/location.png" alt="Адрес" />
            </div>
            <h3>Адрес</h3>
            <p>
              <strong>г. Иркутск</strong><br />
              ул. Ракитная, стр. 8<br />
            </p>
            <div className="working-hours">
              <h4>Режим работы</h4>
              <ul>
                <li><span className="highlight">Понедельник - Пятница:</span> 9:00 - 18:00</li>
                <li><span className="highlight">Суббота - Воскресенье:</span> выходной</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}