'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <h1>Металлоконструкции любой сложности</h1>
        <p>Производство зданий, цехов, ангаров и малых архитектурных форм</p>
        <div className="hero-buttons">
          <Link href="#contact" className="btn btn-primary">
            Связаться с нами
          </Link>
          <Link href="#services" className="btn btn-outline">
            Наши работы
          </Link>
        </div>
      </div>
    </section>
  )
}