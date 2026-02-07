'use client'

import { useState } from 'react'
import SectionTitle from '../SectionTitle/SectionTitle'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faBuilding, 
  faWarehouse, 
  faLayerGroup,
  faStairs, 
  faUmbrellaBeach, 
  faRulerCombined,
  faArrowRight 
} from '@fortawesome/free-solid-svg-icons'

const mainServices = [
  {
    icon: faBuilding,
    title: 'Здания и цеха',
    description: 'Производство металлических каркасов для промышленных зданий, производственных цехов и складских комплексов любой площади и конфигурации.',
    imageText: 'Промышленные здания и цеха',
    image: '/images/warehouse.jpg'
  },
  {
    icon: faWarehouse,
    title: 'Ангары и гаражи',
    description: 'Строительство ангаров различного назначения, гаражных боксов, автостоянок и других сооружений из металлоконструкций.',
    imageText: 'Ангары и гаражи',
    image: '/images/warehouse2.jpg'
  },
  {
    icon: faLayerGroup,
    title: 'Сварные конструкции',
    description: 'Изготовление колонн, балок, ферм и других несущих конструкций по чертежам заказчика с соблюдением всех норм и стандартов.',
    imageText: 'Сварные конструкции',
    image: '/images/factory.jpg'
  }
]

const secondaryServices = [
  {
    icon: faStairs,
    title: 'Лестницы и козырьки',
    description: 'Изготовление металлических лестниц любой сложности, входных групп, козырьков и навесов над входами в здания.',
    imageText: 'Лестницы и козырьки',
    image: '/images/stairs.jpg'
  },
  {
    icon: faUmbrellaBeach,
    title: 'Навесы и беседки',
    description: 'Производство уличных навесов для автомобилей, зон отдыха, беседок и других малых архитектурных форм для загородных участков.',
    imageText: 'Навесы и беседки',
    image: '/images/awnings.jpg'
  },
  {
    icon: faRulerCombined,
    title: 'Ворота и ограждения',
    description: 'Изготовление въездных и гаражных ворот, калиток, заборов и ограждений из металла с различными вариантами отделки.',
    imageText: 'Ворота и ограждения',
    image: '/images/fence.jpg'
  }
]

export default function Services() {
  const [activeTab, setActiveTab] = useState<'main' | 'secondary'>('main')

  return (
    <section className="services" id="services">
      <div className="container">
        <SectionTitle 
          title="Наши услуги" 
          subtitle="Производство металлоконструкций любой сложности"
        />
        
        <div className="services-tabs">
          <button 
            className={`tab-btn ${activeTab === 'main' ? 'active' : ''}`}
            onClick={() => setActiveTab('main')}
          >
            Основные направления
          </button>
          <button 
            className={`tab-btn ${activeTab === 'secondary' ? 'active' : ''}`}
            onClick={() => setActiveTab('secondary')}
          >
            Второстепенные направления
          </button>
        </div>
        
        <div className="services-content">
          {(activeTab === 'main' ? mainServices : secondaryServices).map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-image">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="image-full"
                />
              </div>
              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="service-link">
                  Подробнее <FontAwesomeIcon icon={faArrowRight} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}