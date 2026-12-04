/** Shared brand → page links for home tabs and spare-parts logos. */
export const BRAND_HREF = {
  toyota: '/toyota-service-dubai/',
  suzuki: '/suzuki-service-dubai/',
  nissan: '/nissan-service-dubai/',
  mitsubishi: '/mitsubishi-service-dubai/',
  lexus: '/lexus-service-dubai/',
  honda: '/honda-service-dubai/',
  infiniti: '/infiniti-service-dubai/',
  mazda: '/mazda-service-dubai/',
  gmc: '/gmc-service-dubai/',
  chevrolet: '/chevrolet-service-dubai/',
  ford: '/ford-service-dubai/',
  'mercedes-benz': '/mercedes-service-dubai/',
  mercedes: '/mercedes-service-dubai/',
  audi: '/audi-service-dubai/',
  bmw: '/bmw-service-dubai/',
  mini: '/mini-service-dubai/',
  mg: '/mg-service-dubai/',
  chery: '/chery-service-dubai/',
  jetour: '/jetour-service-dubai/',
  jac: '/jac-service-dubai/',
  geely: '/geely-service-dubai/',
  byd: '/byd-service-dubai/',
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
