'use client'

import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faIndustry, 
  faPhone, 
  faHardHat, 
  faComments, 
  faSearch, 
  faCogs, 
  faClock,
  faBuilding,
  faWarehouse,
  faStairs,
  faUmbrellaBeach,
  faMapMarker,
  faEnvelope,
  faMobile,
  faFax,
  faInbox,
  faFileInvoice,
  faTools,
  faClock as faClockO,
  faBolt,
  faArrowRight,
  faBars,
  faTimes,
} from '@fortawesome/free-solid-svg-icons'

interface IconProps {
  name: string
  size?: 'xs' | 'sm' | 'lg' | 'xl' | '2xl' | '1x' | '2x' | '3x' | '4x' | '5x' | '6x' | '7x' | '8x' | '9x' | '10x'
  className?: string
}

const iconMap: { [key: string]: IconProp } = {
  'industry': faIndustry,
  'phone': faPhone,
  'hard-hat': faHardHat,
  'comments': faComments,
  'search': faSearch,
  'cogs': faCogs,
  'clock': faClock,
  'building': faBuilding,
  'warehouse': faWarehouse,
  'stairs': faStairs,
  'umbrella-beach': faUmbrellaBeach,
  'map-marker': faMapMarker,
  'envelope': faEnvelope,
  'mobile': faMobile,
  'fax': faFax,
  'inbox': faInbox,
  'file-invoice': faFileInvoice,
  'tools': faTools,
  'clock-o': faClockO,
  'bolt': faBolt,
  'arrow-right': faArrowRight,
  'bars': faBars,
  'times': faTimes,
}

export default function Icon({ name, size = '1x', className = '' }: IconProps) {
  const icon = iconMap[name]
  
  if (!icon) {
    console.warn(`Icon "${name}" not found`)
    return null
  }

  return (
    <FontAwesomeIcon 
      icon={icon} 
      size={size} 
      className={className} 
    />
  )
}