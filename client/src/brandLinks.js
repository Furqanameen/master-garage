/** Brand logos link to specialization hubs (individual make URLs 301 into these). */
export const BRAND_HREF = {
  toyota: '/japanese-car-service-dip/',
  suzuki: '/japanese-car-service-dip/',
  nissan: '/japanese-car-service-dip/',
  mitsubishi: '/japanese-car-service-dip/',
  lexus: '/japanese-car-service-dip/',
  honda: '/japanese-car-service-dip/',
  infiniti: '/japanese-car-service-dip/',
  mazda: '/japanese-car-service-dip/',
  gmc: '/american-car-repair-dip/',
  chevrolet: '/american-car-repair-dip/',
  ford: '/american-car-repair-dip/',
  'mercedes-benz': '/german-car-specialist-dip/',
  mercedes: '/german-car-specialist-dip/',
  audi: '/german-car-specialist-dip/',
  bmw: '/german-car-specialist-dip/',
  mini: '/german-car-specialist-dip/',
  mg: '/chinese-car-service-dip/',
  chery: '/chinese-car-service-dip/',
  jetour: '/chinese-car-service-dip/',
  jac: '/chinese-car-service-dip/',
  geely: '/chinese-car-service-dip/',
  byd: '/chinese-car-service-dip/',
};

export const GROUP_HREF = {
  Japanese: '/japanese-car-service-dip/',
  American: '/american-car-repair-dip/',
  German: '/german-car-specialist-dip/',
  European: '/specializations/',
  Chinese: '/chinese-car-service-dip/',
  Others: '/specializations/',
};

export function brandHref(alt = '', group = '') {
  const key = alt.replace(/ logo$/i, '').trim().toLowerCase();
  return BRAND_HREF[key] || GROUP_HREF[group] || '/specializations/';
}
