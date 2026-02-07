export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-col">
          <div className="footer-logo">
            <img src="/icons/logo.png" alt="МеталлСтрой" className="logo-icon" />
          </div>
          <p>
            Мы — небольшое, активно развивающееся производство металлоконструкций. 
            Наша компания образована командой технических специалистов с многолетним 
            опытом работы.
          </p>
        </div>
        
        <div className="footer-col">
          <h3>Навигация</h3>
          <ul>
            <li><a href="#home">Главная</a></li>
            <li><a href="#about">О компании</a></li>
            <li><a href="#services">Услуги</a></li>
            <li><a href="#contact">Контакты</a></li>
            <li><a href="#process">Процесс</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h3>Услуги</h3>
          <ul>
            <li><a href="#services">Здания и цеха</a></li>
            <li><a href="#services">Ангары и гаражи</a></li>
            <li><a href="#services">Сварные конструкции</a></li>
            <li><a href="#services">Лестницы и козырьки</a></li>
            <li><a href="#services">Ворота и ограждения</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h3>Контакты</h3>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">
              <img src="/icons/location.png" alt="Адрес" />
            </div>
            <div className="footer-contact-text">
              <p>г. Иркутск, ул. Ракитная, стр. 8</p>
            </div>
          </div>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">
              <img src="/icons/phone.png" alt="Телефон" />
            </div>
            <div className="footer-contact-text">
              <p><a href="tel:+79501164745">+7 (950) 116-47-45</a></p>
            </div>
          </div>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">
              <img src="/icons/telegram.png" alt="Telegram" />
            </div>
            <div className="footer-contact-text">
              <p><a href="https://t.me/metal_secure" target="_blank" rel="noopener noreferrer">@MetalSecure</a></p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="copyright">
        <p>&copy; 2026 Metal Secure. Все права защищены.</p>
      </div>
    </footer>
  )
}