// Existing mastermechanics.ae pages, keyed by their original paths and image URLs.

import { brandLogos } from './seoOverlay.js';

export const LOGO = '/images/master-mechanics-garage-logo.png';
export const OG_DEFAULT = '/images/master-mechanics-garage-car-service-dubai-dip.jpg';
const logo = (slug, alt) => ({ alt: `${alt} logo`, src: brandLogos[slug] });

/* ------------------------------------------------------------------ brands (spare parts page + home) */
export const brandGroups = [
  { name: 'Japanese', logos: [
    logo('toyota-service-dubai', 'Toyota'),
    logo('suzuki-service-dubai', 'Suzuki'),
    logo('nissan-service-dubai', 'Nissan'),
    logo('mitsubishi-service-dubai', 'Mitsubishi'),
    logo('lexus-service-dubai', 'Lexus'),
    logo('honda-service-dubai', 'Honda'),
    logo('infiniti-service-dubai', 'Infiniti'),
    logo('mazda-service-dubai', 'Mazda'),
  ] },
  { name: 'American', logos: [
    logo('ford-service-dubai', 'Ford'),
    logo('gmc-service-dubai', 'GMC'),
    logo('chevrolet-service-dubai', 'Chevrolet'),
  ] },
  { name: 'German', logos: [
    logo('bmw-service-dubai', 'BMW'),
    logo('mercedes-service-dubai', 'Mercedes-Benz'),
    logo('audi-service-dubai', 'Audi'),
    logo('mini-service-dubai', 'MINI'),
  ] },
  { name: 'European', logos: [
    logo('mini-service-dubai', 'MINI'),
    logo('bmw-service-dubai', 'BMW'),
    logo('mercedes-service-dubai', 'Mercedes-Benz'),
    logo('audi-service-dubai', 'Audi'),
    { alt: 'Vauxhall logo', src: '/images/master-mechanics-garage-vauxhall-service-dubai.jpg' },
  ] },
  { name: 'Chinese', logos: [
    logo('mg-service-dubai', 'MG'),
    logo('chery-service-dubai', 'Chery'),
    logo('jetour-service-dubai', 'Jetour'),
    logo('jac-service-dubai', 'JAC'),
    logo('geely-service-dubai', 'Geely'),
    logo('byd-service-dubai', 'BYD'),
  ] },
  { name: 'Others', logos: [
    { alt: 'Vauxhall logo', src: '/images/master-mechanics-garage-vauxhall-service-dubai.jpg' },
    { alt: 'TVR logo', src: '/images/master-mechanics-garage-tvr-service-dubai.png' },
    { alt: 'Triumph logo', src: '/images/master-mechanics-garage-triumph-service-dubai.png' },
    { alt: 'Morgan logo', src: '/images/master-mechanics-garage-morgan-service-dubai.png' },
    logo('mini-service-dubai', 'MINI'),
  ] },
];

const homeBrandStrip = [
  '/images/master-mechanics-garage-audi-service-dubai.jpg', '/images/master-mechanics-garage-bmw-service-dubai.jpg', '/images/master-mechanics-garage-mini-cooper-service-dubai.jpg', '/images/master-mechanics-garage-toyota-service-dubai.jpg',
  '/images/master-mechanics-garage-mercedes-benz-service-dubai.jpg', '/images/master-mechanics-garage-mg-service-dubai.jpg', '/images/master-mechanics-garage-byd-service-dubai.jpg', '/images/master-mechanics-garage-chevrolet-service-dubai.jpg', '/images/master-mechanics-garage-gmc-service-dubai.jpg',
];

/* ------------------------------------------------------------------ pages */
export const pages = [];

pages.push({
  path: '/', type: 'home', nav_label: 'Home', sort_order: 0,
  title: 'Car Service Centre in Dubai Investment Park | DIP Auto Workshop',
  meta_description: "Master Mechanics Garage is Dubai Investment Park's best car service center. Expert auto repair & servicing for all brands.",
  h1: "Dubai's Trusted Car Service & Repair Center - Easy, Quick & Reliable!",
  hero_image: OG_DEFAULT,
  content: {
    hero: {
      sub: 'Independent workshop in DIP 2. Diagnostics first, clear estimates, genuine or OEM-quality parts.',
      cta: 'Explore Services', image: OG_DEFAULT,
    },
    badge: 'Book a service in Dubai Investment Park',
    chips: ['AC Repair Service', 'Electric Repair Service', 'Engine Repair', 'Car Maintenance', 'Car Dent Paint', 'Wheel Alignment'],
    brandsTitle: 'Car Brands We Serve',
    brandStrip: homeBrandStrip,
    brandGroups,
    workshopImage: '/images/master-mechanics-garage-workshop-dubai-dip.jpg',
    why: {
      title: 'Why Choose Us',
      intro: 'Honest workshop work in DIP 2: we diagnose, quote in writing, then repair with the right parts for your car.',
      items: [
        { icon: '/images/master-mechanics-garage-expert-technicians.png', title: 'Expert Technicians', text: 'Mechanics who work daily on German, Japanese, American and Chinese cars.' },
        { icon: '/images/master-mechanics-garage-advanced-equipment.png', title: 'Advanced Equipment', text: 'Scan tools and workshop equipment for diagnostics before any repair.' },
        { icon: '/images/master-mechanics-garage-genuine-spare-parts.png', title: 'OEM-Quality Parts', text: 'Genuine or OEM-quality parts chosen for your make and model.' },
        { icon: '/images/master-mechanics-garage-transparent-pricing.png', title: 'Transparent Pricing', text: 'Written estimates before work starts. No surprise add-ons.' },
        { icon: '/images/master-mechanics-garage-customer-satisfaction.png', title: 'Customer Satisfaction', text: 'Clear updates on WhatsApp or phone until the job is done.' },
      ],
    },
    servicesTitle: 'Our Services',
    services: [
      { title: 'AC Repair Service', path: '/ac-repair-service/', image: '/images/master-mechanics-garage-car-ac-repair-dubai-dip.jpg',
        text: 'Weak cooling, leaks and compressor faults fixed in DIP 2. Leak test, gas refill and repairs so the cabin stays cold in Dubai heat.' },
      { title: 'Electric Repair Service', path: '/car-electrical-repair/', image: '/images/master-mechanics-garage-car-electrical-repair-dubai-dip.png',
        text: 'Battery, alternator, starter, wiring and module faults. We scan first, then repair the real cause.' },
      { title: 'Engine Repair', path: '/engine-repair-service/', image: '/images/master-mechanics-garage-car-engine-repair-dubai-dip.jpg',
        text: 'Overheating, oil leaks, sensors and mechanical faults. Diagnosis, clear estimate, then the repair.' },
      { title: 'Fuel Injector Service', path: '/injector-cleaning-service/', image: '/images/master-mechanics-garage-fuel-injector-service-dubai-dip.jpg',
        text: 'Rough idle, poor economy or misfires from dirty injectors. Clean and test so the engine runs evenly again.' },
      { title: 'Car Maintenance', path: '/maintenance-service/', image: '/images/master-mechanics-garage-car-maintenance-dubai-dip.jpg',
        text: 'Oil, filters, plugs and inspection on schedule. Minor and major service for cars that drive Dubai every day.' },
      { title: 'Car Repair Work', path: '/engine-repair-service/', image: '/images/master-mechanics-garage-engine-sensor-repair-dubai.jpg',
        text: 'Mechanical repair for everyday and specialist makes. Brakes, gearbox, cooling, electrics and more from one workshop.' },
      { title: 'Car Denting Painting', path: '/car-denting-painting-service/', image: '/images/master-mechanics-garage-car-denting-painting-dubai-dip.jpg',
        text: 'Dent repair, colour-matched paint and tidy finish work in our DIP body bay.' },
      { title: 'Wheel Alignment & Balancing', path: '/wheel-alignment-and-tire-balancing/', image: '/images/master-mechanics-garage-wheel-alignment-balancing-dubai-dip.jpg',
        text: 'Pulling, vibration or uneven tyre wear. Computer alignment and balancing so the car tracks straight.' },
    ],
    testimonialsTitle: 'Happy Clients & Google Feedback',
    testimonials: [
      { name: 'Rohan Melvin', rating: 5, text: 'I just did my second repair service from them yesterday. Since my first introduction and job here few months ago, I have been really impressed with their fast nature of work, knowledge and first class repair and advice. Both times my cars fixed properly without issues at affordable price.' },
      { name: 'Arpit Sondhi', rating: 5, text: 'The garage is very well maintained. Staff very friendly and knowledgeable. Special mention for the service manager IK MULLA, who gave free pick up and drop option for MAG 5- Dubai South customers and also a good discount.' },
      { name: 'Varghese Philip', rating: 5, text: 'I had a great experience at Master Mechanics! The team is skilled, especially with European and Japanese cars, and offers transparent pricing with genuine parts. They provide excellent service, including pick-up and drop-off.' },
      { name: 'J. Michael Rivera', rating: 5, text: 'Master mechanics Auto Workshop is top-notch! Fraz, the supervisor, was incredibly professional and knowledgeable. Highly recommend for their honesty, transparency, and competitive pricing.' },
      { name: 'Christof Lexner', rating: 5, text: 'The service here is unparalleled. I look for honesty and service at a car shop and this place delivers consistently.' },
      { name: 'Paul Alford', rating: 5, text: 'Great service and honest mechanic I always come when I have an issue with my cars and always recommend this place to everybody.' },
    ],
    closing: 'Keep your car running smoothly and safely with expert servicing. From oil changes to full inspections, we’ve got you covered.',
  },
});

pages.push({
  path: '/services/', type: 'services_index', nav_label: 'Services', sort_order: 1,
  title: 'Luxury Car Repair & Auto Service in South Dubai',
  meta_description: 'Premium car repair, diagnostics, ECU programming, AC, electrical, brakes, tyres and body work for luxury and everyday cars in South Dubai.',
  h1: 'Car Repair & Auto Services in South Dubai',
  subtitle: 'Everything your car needs under one roof in Dubai Investment Park.',
  content: {
    intro: [
      'Repair and maintenance workshop in Dubai Investment Park for everyday and specialist cars. Engine, AC, electrics, brakes, tyres, body work and diagnostics under one roof.',
    ],
    highlights: [
      'Engine overhauls, diagnostics, timing belts and overheating repair', 'ECU and key programming', 'Fuel injector and throttle-body service',
      'Minor and major service, oil and coolant flush', 'Air conditioning, radiators and water pumps',
      'Electrical – battery, alternator, starter and wiring', 'Tyre replacement, shocks and power steering', 'Brakes, clutch and exhaust',
      'RTA inspection prep', 'Body work – denting, painting, hail and rust',
    ],
    perks: ['Fast delivery of your car to your door', 'Customer lounge with free WiFi', 'Competitive, transparent pricing'],
  },
});

pages.push({
  path: '/about/', type: 'static', nav_label: 'About', sort_order: 2,
  title: 'About Master Mechanics Garage | Car Service Center in Dubai Investment Park',
  // The live page has placeholder text ("jjggjgkgkgk") as its meta description – replaced here.
  meta_description: 'Master Mechanics Garage is a car service center in Dubai Investment Park 2 for German, European, Japanese, American and Chinese cars. Genuine parts, transparent pricing.',
  h1: 'Know Us Better',
  hero_image: '/images/master-mechanics-garage-workshop-dubai-dip.jpg',
  content: {
    intro: [
      'Master Mechanics Garage LLC is an independent workshop in Dubai Investment Park 2.',
      'We service German, European, Japanese, American and Chinese cars: BMW, Mercedes-Benz, Toyota, Honda, Ford, Chevrolet, MG, Chery, Jetour, JAC, Geely, BYD and more. Diagnostics first, genuine or OEM-quality parts, and a written estimate before work starts.',
      'Ask about pick-up and drop-off for nearby areas. Call, WhatsApp or use the booking form and we will confirm a time that suits you.',
    ],
    sections: [
      { heading: 'Our team', paragraphs: [
        'Technicians in DIP 2 who work on German, Japanese, American and Chinese cars every day. Enough hands on the bay so jobs move without long wait times.',
        'You get a clear estimate, honest updates, and the right-spec parts for the repair.',
      ] },
      { heading: 'Contact us', bullets: [
        '+971 455 491 81',
        '+971 58 621 9014',
        'carcare@mastermechanics.ae',
        'Master Mechanics Garage LLC Warehouse No. 49, Building No. 3, Span Precast Compound 71 Street, Dubai Investment Park 2 (DIP 2) Dubai, United Arab Emirates',
      ] },
    ],
  },
});

pages.push({
  // Retired sales page: 301 → /services/ (see HARD_REDIRECTS). Kept unpublished so it leaves the sitemap.
  path: '/spare-parts/', type: 'spare_parts', nav_label: null, in_menu: false, sort_order: 3,
  published: false, noindex: true,
  title: 'Car Services DIP | Master Mechanics',
  meta_description: 'Car service and repair in Dubai Investment Park. This old spare-parts URL now points to our services.',
  h1: 'Car services in Dubai Investment Park',
  subtitle: 'Workshop repairs only. We fit parts as part of the job, we do not run a separate parts shop.',
  hero_image: LOGO,
  faq: [],
  content: {
    intro: [
      'Master Mechanics is a repair workshop. Parts are fitted during service and repair jobs, not sold as a standalone counter.',
    ],
    groups: brandGroups,
    categories: [
      { title: 'Accessories & miscellaneous', items: ['Towing and cargo holders', 'Deflectors, mudguards & mouldings', 'Additional equipment'] },
      { title: 'Maintenance parts', items: ['Filters', 'Lamps', 'Wipers', 'Ignition', 'Glow plugs', 'Brake shoes', 'Brake disc / drum', 'Tools'] },
      { title: 'Engine', items: ['Sensors, units, valves, controllers', 'Engine assembly', 'Cylinder block / crankcase', 'Cylinder head', 'Engine mounting', 'Gaskets and seals', 'Drive belts', 'Valvetrain, timing belts, pulleys', 'Ventilation / recirculation', 'Lubrication system', 'Gears, pulleys, sprockets'] },
      { title: 'Exhaust system', items: ['Sensors, units, valves, controllers', 'Gaskets', 'Exhaust manifold', 'Resonator / middle part', 'Mounting', 'Muffler / rear part', 'Pipes, repair parts, flexible corrugated pipes'] },
      { title: 'Body, car & glass', items: ['Front and rear bumpers', 'Radiator grille', 'Hood', 'Front / rear wing', 'Engine compartment parts', 'Mirrors', 'Doors, glass lifters, handles, locks', 'Car glass', 'Passenger and luggage compartments', 'Safety systems', 'Body frames', 'Fuel tank cap', 'Trunk lid', 'Headlight / windshield wiper', 'Exterior and interior lighting', 'Mouldings, reflectors, spoilers', 'Emblems and plates'] },
      { title: 'Heating & AC', items: ['Sensors, units, valves, controllers', 'AC compressors', 'Evaporators / dehumidifiers', 'Interior heater', 'System pipes', 'Heater radiator', 'Interior filter', 'Air ducts'] },
      { title: 'Suspension & chassis', items: ['Front / rear subframe', 'Shock absorbers', 'Springs / torsion bars', 'Bump stops / boots', 'Steering knuckle, hub', 'Arms, tie rods', 'Stabilizer', 'Rear beam'] },
      { title: 'Transmission & gearbox', items: ['Sensors, units, valves, controllers', 'Automatic transmission components', 'Manual transmission components', 'Transmission mounts', 'Gear shift mechanism', 'Gaskets and seals', 'Clutch systems', 'Lubrication', 'Wheel drive'] },
      { title: 'Wheels & tyres', items: ['Wheel bolts, pins, nuts', 'Stamped and alloy wheels', 'Tyres'] },
      { title: 'Steering', items: ['Sensors, units, valves, controllers', 'Steering wheels', 'Steering column', 'Tie rod end', 'Steering rack', 'Tie rod / idler arm', 'Power steering'] },
      { title: 'Fuel system', items: ['Sensors, units, valves, controllers', 'Fuel tank', 'Vacuum systems', 'Injectors / carburettors', 'Fuel pumps', 'Accelerator pedals', 'Fuel piping', 'Fuel nozzles'] },
      { title: 'Air system', items: ['Sensors, units, valves, controllers', 'Vacuum systems', 'Intake manifold', 'Air filters'] },
      { title: 'Ignition system', items: ['Sensors and units', 'Ignition lock', 'Ignition coil', 'Spark plugs'] },
      { title: 'Brake system', items: ['Sensors, units, valves, controllers', 'Disc brakes', 'Disc brake pads', 'Drum brakes', 'Drum brake shoes', 'Parking brake', 'Caliper', 'Brake pedal', 'Master cylinder', 'Hoses and tubes', 'Brake booster', 'Repair kits'] },
      { title: 'Electrical', items: ['Car battery', 'Audio, video, communication, navigation', 'Control units', 'Switches, buttons, keys', 'Alternator', 'Sensors', 'Relays', 'Fuses', 'Starter', 'Exterior and interior lighting', 'Wiring', 'Electric motors and pumps'] },
    ],
  },
});

pages.push({
  path: '/faq/', type: 'faq', nav_label: 'FAQ', sort_order: 4,
  title: 'FAQ - Mastermechanics', meta_description: "You've got questions? We've got answers – car painting, tyre rotation, synthetic oil and overheating, answered by Master Mechanics in Dubai Investment Park.",
  h1: 'Frequently Asked Questions', content: {},
});

pages.push({
  path: '/gallery/', type: 'gallery', nav_label: 'Gallery', sort_order: 5, noindex: true,
  title: 'Gallery - Mastermechanics', meta_description: 'Photo gallery of our workshop and work at Master Mechanics Garage, Dubai Investment Park.',
  h1: 'Photo Gallery', content: {},
});

pages.push({
  path: '/blog/', type: 'blog_index', nav_label: 'Blog', sort_order: 6,
  title: 'Blog - Mastermechanics',
  meta_description: 'Car care tips, servicing guides and brand-specific advice for Dubai drivers from the Master Mechanics team.',
  h1: 'Blog', content: {},
});

/* Blog category archives — indexable hub pages that link to posts */
[
  { slug: 'care-tips', name: 'Care Tips', title: 'Car Care Tips | DIP Garage Blog' },
  { slug: 'maintenance', name: 'Maintenance', title: 'Car Maintenance Guides | DIP Blog' },
  { slug: 'uncategorized', name: 'Uncategorized', title: 'Garage Articles | Master Mechanics Blog' },
  { slug: 'auto-service', name: 'Auto Service', title: 'Auto Service Guides | DIP Dubai Blog' },
].forEach((c, i) => pages.push({
  path: `/blog/category/${c.slug}/`, type: 'blog_category', nav_label: null, sort_order: 40 + i,
  noindex: false,
  title: c.title,
  meta_description: `${c.name} articles from Master Mechanics Garage in Dubai Investment Park — practical guides for Dubai drivers.`,
  h1: c.name,
  content: { category_slug: c.slug, category_name: c.name },
}));

pages.push({
  path: '/contact/', type: 'contact', nav_label: 'Contact', in_menu: true, sort_order: 7,
  title: 'Contact - Mastermechanics',
  meta_description: 'Visit Master Mechanics Garage LLC, Warehouse No. 49, Building No. 3, Span Precast Compound 71 Street, DIP 2, Dubai.',
  h1: 'Contact Us',
  content: {
    intro: ['Visit us in DIP 2, or call and WhatsApp the same day. Address, phone and map are listed below.'],
    sections: [
      { heading: 'Hours of operation', bullets: ['Monday – Saturday: 9:00 AM – 7:00 PM', 'Sunday: closed'] },
    ],
  },
});

pages.push({
  path: '/booking/', type: 'booking', nav_label: 'Book', in_menu: true, sort_order: 8,
  noindex: true,
  title: 'Book Car Service DIP | Appointment',
  meta_description: 'Book a car service appointment at Master Mechanics Garage in Dubai Investment Park. We confirm the time by phone or WhatsApp.',
  h1: 'Book an appointment',
  subtitle: 'Tell us about your car and we will confirm a time that suits you.',
  content: {
    intro: ['Send the form, call or WhatsApp. Tell us the car and the job; we confirm a time that works.'],
  },
});

pages.push({
  path: '/thank-you/', type: 'static', nav_label: null, sort_order: 9, noindex: true,
  title: 'Thank you - Mastermechanics',
  meta_description: 'Thank you for contacting Master Mechanics Garage. Our team will connect with you very soon.',
  h1: 'Thank You!!',
  hero_image: '/images/master-mechanics-garage-spare-parts-dubai-dip.jpg',
  content: {
    intro: ['Our team will connect with you very soon.'],
  },
});

pages.push({
  path: '/areas-we-serve/', type: 'location', nav_label: 'Areas', in_menu: false, sort_order: 4,
  title: 'Areas We Serve | Car Service from DIP 2',
  meta_description: 'Master Mechanics Garage in Dubai Investment Park 2 serves DIP, Jebel Ali, Green Community, Dubai South, Arabian Ranches and nearby areas.',
  h1: 'Areas we serve from DIP 2',
  subtitle: 'The workshop is in Dubai Investment Park 2. These are the communities we see most.',
  content: {
    intro: [
      'The workshop is based in Dubai Investment Park 2. Drivers from nearby communities book service, diagnosis and repair here.',
      'Farther areas can drive in, or ask on WhatsApp +971 58 621 9014 whether pick-up is available from your area, including timing and any charge.',
    ],
    sections: [
      { heading: 'Dubai Investment Park', paragraphs: [
        'If you live or work in DIP, this is a local workshop. Typical jobs are service, AC, brakes and batteries after summer heat.',
        'See the dedicated page for [DIP car service](/car-service-dubai-investment-park/).',
      ] },
      { heading: 'Jebel Ali, Green Community, Dubai South, Arabian Ranches', paragraphs: [
        'These areas sit close enough for a same-day drop-off when booked early. Each has its own page with local notes.',
      ] },
      { heading: 'Other areas', paragraphs: [
        'Marina, JVC, Al Barsha, Mudon, Sports City, Al Furjan, Remraam and Dubai Industrial City drivers also use the workshop. Details for those communities live on this hub rather than as thin clone pages.',
      ] },
    ],
    related: ['/car-service-dubai-investment-park/', '/car-service-jebel-ali/', '/services/', '/booking/'],
  },
  faq: [
    { q: 'Do you only work on cars from DIP?', a: 'No. The workshop is in DIP 2, but we take cars from across Dubai when you can drop off or we confirm collection.' },
    { q: 'Is pick-up free?', a: 'Ask on WhatsApp +971 58 621 9014 about current pick-up coverage, timing and any charge for your area.' },
  ],
});

pages.push({
  path: '/workshop/', type: 'static', nav_label: null, sort_order: 10,
  title: 'Workshop | Master Mechanics Garage DIP, Dubai',
  meta_description: "Master Mechanics Garage is Dubai Investment Park's car service centre with a customer lounge and service for Japanese, American, German, European and Chinese cars.",
  h1: 'Quality Care You Can Count On',
  hero_image: '/images/master-mechanics-garage-car-maintenance-dubai-dip.jpg',
  content: {
    intro: [
      'Full workshop in Dubai Investment Park 2 for service, repairs, AC, electrics and body work. Customer lounge with WiFi while you wait.',
    ],
    sections: [
      { heading: 'While you wait', paragraphs: [
        'Use the lounge, WiFi and washrooms. Prefer to leave the car? Ask about pick-up and drop-off for nearby areas.',
      ] },
      { heading: 'Our popular services', bullets: [
        { title: 'Brakes', text: 'Pads, discs and fluid when the pedal feels soft or the car pulls.' },
        { title: 'Transmission', text: 'Fluid service and diagnostics for auto and manual gearboxes.' },
        { title: 'Car programming', text: 'ECU and key work after repairs or battery changes.' },
        { title: 'Oil changes', text: 'Spec oil and filter, with a quick multi-point check.' },
        { title: 'Fuel injector', text: 'Clean and test when idle is rough or economy drops.' },
        { title: 'Engines', text: 'Scan, cooling checks and mechanical repair when needed.' },
      ] },
    ],
  },
});

pages.push({
  path: '/car-service-centre-in-dubai-investment-park-dip-auto-workshop/', type: 'static', nav_label: null, sort_order: 11,
  noindex: true,
  title: 'Get Started | Master Mechanics Garage LLC',
  meta_description: 'Choose spare parts and lubricants or the Master Mechanics workshop in Dubai Investment Park.',
  h1: 'Where Would You Like to Go?',
  content: {
    intro: ['Master Mechanics Garage LLC – spare parts & lubricants, or book the workshop.'],
    sections: [
      { heading: 'Choose a destination', links: ['/services/', '/about/'] },
    ],
  },
});

/* ------------------------------------------------------------------ services (original 9) */
const wa = 'Message us on WhatsApp or book an appointment and our team will get back to you.';
const svc = (o) => pages.push({ type: 'service', in_menu: true, ...o });

svc({
  path: '/ac-repair-service/', nav_label: 'Ac Repair Service', sort_order: 10, card_image: '/images/master-mechanics-garage-car-ac-repair-dubai-dip.jpg',
  title: 'Best Car AC Repair in DIP | Auto Cooling System Repair in DIP',
  meta_description: 'Affordable, expert car AC and cooling system repair in Dubai Investment Park so you stay comfortable on the road – Master Mechanics.',
  h1: "DIP's Premier Auto AC Repair Specialists", subtitle: "Stay Cool with Dubai Investment Park's Most Trusted AC Repair Experts.",
  content: {
    intro: ['Car AC not cooling in Dubai heat? We leak-test the system, refill gas and repair compressors and condensers in DIP 2, with a clear estimate before work starts.'],
    sections: [
      { heading: 'Get your car’s cooling fixed', bullets: ['Ensure optimum efficiency', 'Fix strange sounds from the compressor', 'Guarantee optimum cabin temperature at all times'] },
      { heading: 'Why choose us', bullets: [
        { title: 'Factory-trained technicians', text: 'regularly updated certifications and experience across many makes and models.' },
        { title: 'State-of-the-art diagnostic equipment', text: 'accurately finds electrical faults and refrigerant leaks.' },
        { title: 'Genuine parts and materials', text: 'manufacturer-approved parts to extend system life and reduce future failures.' },
        { title: 'Same-day service availability', text: 'most routine AC jobs are completed the same day.' },
        { title: 'Competitive pricing structure', text: 'fair, transparent prices with cost breakdowns before work begins.' },
        { title: 'Comprehensive warranty coverage', text: 'repairs and replacements are protected by warranty.' },
        { title: 'Transparent cost estimates', text: 'detailed written estimates before any repair starts.' } ] },
      { heading: 'Schedule your appointment', paragraphs: ['Keep your car’s AC working well despite the heat. Master Mechanics is your professional, reliable and affordable choice for AC repairs in DIP, Dubai. ' + wa] },
    ],
  },
});

svc({
  path: '/car-denting-painting-service/', nav_label: 'Car Denting And Painting', sort_order: 11, card_image: '/images/master-mechanics-garage-car-denting-painting-dubai-dip.jpg',
  title: 'Premium Car Paint & Dent Repair Services in DIP, Dubai',
  meta_description: 'Top-quality car paint, dent repair and detailing at affordable rates in Dubai Investment Park. Visit Master Mechanics Garage for expert service.',
  h1: 'Premium Car Paint Services in DIP, Dubai', subtitle: 'Restore the beauty of your car with experts.',
  content: {
    intro: ['Dent repair, colour-matched paint and detailing from our DIP body bay. We quote before panels or paint go on.'],
    sections: [
      { heading: 'Our range of dent and scratch repair services', bullets: [
        { title: 'Minor collision repair', text: 'from dent removal to scratch repair after minor accidents.' },
        { title: 'Bumper repair', text: 'paint scrapes and scratches from tight parking, fixed by experienced staff.' },
        { title: 'Scratches', text: 'minor and major scratches that spoil your car’s appearance.' },
        { title: 'Professional paint', text: 'premium products and colour-matching technology for touch-ups or full repaints.' },
        { title: 'Expert dent repair', text: 'paintless techniques and traditional body repair for dents of all sizes.' },
        { title: 'Comprehensive auto detailing', text: 'interior deep cleaning, paint correction, clay bar treatment, exterior wash and ceramic coating.' } ] },
      { heading: 'Master Mechanics means quality assurance', paragraphs: ['Every job goes through quality checks under professional lighting with detailed inspections. Work is not finished until it meets our standards.'] },
      { heading: 'We use advanced technology', paragraphs: ['Climate-controlled paint booths, computerised colour matching and professional tools deliver consistent results, even on difficult repairs.'] },
      { heading: 'Why Master Mechanics', bullets: [
        { title: 'Client satisfaction', text: 'records of completed work with before-and-after photos; client inspections welcome.' },
        { title: 'Warranty protection', text: 'covers paint flaws, colour-matching issues and workmanship.' },
        { title: 'Competitive pricing', text: 'clear pricing with detailed cost breakdowns.' },
        { title: 'Emergency services', text: 'fast turnaround for urgent paint touch-ups and accident damage.' } ] },
      { heading: 'What’s more', bullets: ['Custom paint jobs', 'Vintage car restoration', 'Fleet services', 'Insurance claim assistance', 'Mobile estimates', 'Express paint repairs', 'Paint protection packages', 'Premium detailing packages'] },
    ],
  },
});

svc({
  path: '/wheel-alignment-and-tire-balancing/', nav_label: 'Wheel Alignment And Tire Balancing', sort_order: 12, card_image: '/images/master-mechanics-garage-wheel-alignment-balancing-dubai-dip.jpg',
  title: 'Car Wheel Alignment and Tire Balancing in DIP, Dubai',
  meta_description: 'Affordable, expert wheel alignment and tire balancing at Master Mechanics Garage, Dubai Investment Park – smoother, safer drives.',
  h1: 'Professional Tire & Wheel Balancing Services in DIP, Dubai', subtitle: 'Experience smoother rides with expert wheel balancing.',
  content: {
    intro: ['Steering pull or vibration at speed usually means alignment or balance. We set both in DIP 2 so tyres wear evenly.'],
    sections: [
      { heading: 'Why choose our wheel service', bullets: [
        { title: 'Advanced wheel balancing technology', text: 'detects small imbalances that affect tire wear and performance, using static and dynamic balancing.' },
        { title: 'Professional diagnostic process', text: 'we inspect tire pressure, rim condition, mounting and wear patterns before balancing to find underlying issues.' },
        { title: 'Complete tire services', text: 'alignment, rotation and pressure optimisation to extend tire life and even out wear.' },
        { title: 'Expert technical team', text: 'certified technicians with years of experience and ongoing training.' },
        { title: 'Quality materials', text: 'premium balancing materials and wheel weights that meet manufacturer standards.' },
        { title: 'Quick service time', text: 'most balancing jobs finish in about an hour.' },
        { title: 'Competitive pricing', text: 'transparent prices with no hidden fees.' },
        { title: 'Customer education', text: 'we explain the process and share tips to keep your tires performing.' } ] },
    ],
  },
});

svc({
  path: '/car-brake-service/', nav_label: 'Car Brake Service', sort_order: 13,
  title: 'Expert Car Brake Pads Repair and Replacement in DIP, Dubai',
  meta_description: 'Expert brake repair, brake pad replacement and brake service at our Dubai Investment Park garage – top-quality care for your safety.',
  h1: 'Car Brake Repair Services in DIP, Dubai', subtitle: 'Your safety is our priority.',
  content: {
    intro: ['Soft pedal, noise or vibration under braking? We inspect pads, discs, calipers and fluid in DIP 2, then replace what is worn.'],
    sections: [
      { heading: 'Signs your car requires professional brake repair', bullets: [
        'You have to press the pedal harder than usual', 'The pedal feels soft or spongy', 'The car pulls to one side when braking',
        'Unusual noises or vibration', 'Longer stopping distances', 'Brake-related dashboard warning lights' ] },
      { heading: 'How we can help', bullets: [
        { title: 'Professional brake system diagnostics', text: 'full inspection of pad wear, rotor condition, fluid levels and system pressure.' },
        { title: 'Complete brake repair services', text: 'from simple pad replacements to hydraulic system overhauls, tested after every repair.' },
        { title: 'Brake pad replacement', text: 'premium pads matched to your vehicle and driving style, with bedding procedures.' },
        { title: 'Rotor service and replacement', text: 'machined to precision where feasible, replaced when necessary.' },
        { title: 'Emergency brake repairs', text: 'urgent brake issues handled as they arise.' },
        { title: 'Quality parts and materials', text: 'only parts from reliable suppliers.' } ] },
      { heading: 'Our brake service checklist', bullets: ['Full system inspection', 'Brake fluid analysis', 'Wear measurement', 'Hydraulic testing', 'Performance verification', 'Safety certification'] },
      { heading: 'Book brake work', paragraphs: ['Call or WhatsApp the plate and the fault. We inspect pads, discs and fluid, then quote before any parts go on.'] },
    ],
  },
});

svc({
  path: '/car-electrical-repair/', nav_label: 'Electric Repair Service', sort_order: 14, card_image: '/images/master-mechanics-garage-car-electrical-repair-dubai-dip.png',
  title: 'Car Electrical, Battery Repair & Replacement in DIP, Dubai',
  meta_description: 'For reliable and affordable car electrical repair in Dubai Investment Park, trust Master Mechanics – get back on the road fast.',
  h1: 'Car Electrical Repair in DIP, Dubai', subtitle: 'Trust us to deal with the growing complexity of modern vehicle electronics.',
  content: {
    intro: ['Battery, charging, wiring and module faults diagnosed in DIP 2. We scan, test and repair the cause, not just clear the light.'],
    sections: [
      { heading: 'Battery and charging systems', bullets: ['Battery performance and lifespan', 'Alternator efficiency', 'Voltage regulator function', 'Starter motor problems', 'Charging system cables'] },
      { heading: 'Lighting and accessory systems', bullets: ['Headlight and taillight faults', 'Interior lighting', 'Power windows', 'Central locking', 'Entertainment system problems'] },
      { heading: 'Engine management systems', bullets: ['Check engine light issues', 'Sensor malfunctions', 'ECU programming', 'Fuel injection electronics', 'Ignition system problems'] },
      { heading: 'Advanced safety features', bullets: ['ABS electronics', 'Traction control', 'Airbag components', 'Parking sensors', 'Backup camera malfunctions'] },
      { heading: 'Why choose Master Mechanics?', bullets: [
        { title: 'Expert technicians', text: 'certified professionals with automotive electrical experience and ongoing training.' },
        { title: 'State-of-the-art equipment', text: 'advanced tools to find faults, program components and monitor performance.' },
        { title: 'Comprehensive solutions', text: 'thorough diagnostics, clear explanations, quality parts and post-repair testing.' },
        { title: 'Comprehensive testing', text: 'load testing, voltage-drop testing and full system scans after each repair.' },
        { title: 'Transparent pricing', text: 'upfront estimates, no hidden charges or unnecessary repairs.' },
        { title: 'Emergency services', text: 'an emergency team for electrical problems at any time.' },
        { title: 'Customer support', text: 'support from first contact through completion, with regular updates.' },
        { title: 'Warranty protection', text: 'all electrical repairs include warranty coverage.' } ] },
    ],
  },
});

svc({
  path: '/engine-repair-service/', nav_label: 'Engine Repair', sort_order: 15, card_image: '/images/master-mechanics-garage-car-engine-repair-dubai-dip.jpg',
  title: 'Car Engine Diagnostics, Repair and Overhaul Service in DIP',
  meta_description: 'We specialize in affordable car engine repair, oil changes, sensor and overheating repairs in Dubai Investment Park.',
  h1: 'Affordable Car Engine Repair Service Dubai Investment Park', subtitle: 'We are your trusted engine repair experts in DIP, Dubai.',
  content: {
    intro: ['Engine faults, overheating and oil leaks diagnosed in DIP 2. We confirm the cause, quote in writing, then repair.'],
    sections: [
      { heading: 'Comprehensive engine diagnostic services', bullets: ['Full computer scanning', 'Real-time performance monitoring', 'Sensor testing', 'Emissions analysis', 'Engine efficiency evaluation'] },
      { heading: 'Expert engine repair solutions', bullets: ['Engine mount repair', 'Sensor replacement', 'Overheating fixes', 'Complete overhauls', 'Timing belt replacement', 'Head gasket repair', 'Engine tuning'] },
      { heading: 'Oil change service', paragraphs: ['Choose synthetic or conventional oil with OEM-specified filters. Every oil change includes a multi-point inspection, fluid top-ups, used oil disposal and advice on change intervals.'] },
      { heading: 'Performance enhancement', bullets: ['Advanced tuning', 'Fuel system cleaning', 'Performance diagnostics', 'Power and fuel efficiency improvements', 'Custom tuning'] },
      { heading: 'Why choose Master Mechanics', bullets: ['24/7 emergency response', 'Quick diagnostics', 'Efficient repairs', 'Mobile service', 'Priority scheduling for urgent jobs'] },
      { heading: 'How our process works', bullets: [
        { title: '1. Get a quote', text: 'tell us about your car and the problem.' },
        { title: '2. Make a booking', text: 'approve the quote and book collection and delivery – or visit the service center in person.' },
        { title: '3. We repair', text: 'receive your repaired car.' } ] },
      { heading: 'Signs that your car engine needs your attention right away', bullets: ['Strange noises', 'Poor power', 'Engine light on', 'Increase in oil consumption'] },
    ],
  },
});

svc({
  path: '/injector-cleaning-service/', nav_label: 'Injector Cleaning Service', sort_order: 16, card_image: '/images/master-mechanics-garage-fuel-injector-service-dubai-dip.jpg',
  title: 'Best Car Fuel Injector Cleaning Service in Dubai Investment Park',
  meta_description: 'Get expert fuel injector cleaning services in DIP, Dubai. Improve engine performance, fuel economy & emissions with Master Mechanics.',
  h1: 'Best Car Fuel Injector Cleaning Service in DIP, Dubai', subtitle: "Optimize your engine's performance with affordable fuel injector services.",
  content: {
    intro: ['Dirty injectors cause rough idle and poor economy. We clean and test injectors in DIP 2 for petrol cars of all common makes.'],
    sections: [
      { heading: 'Fuel injection system', paragraphs: ['An electronic fuel injection system uses sensors and control modules to time each injector’s opening and closing, delivering precise amounts of fuel to the cylinders. Injectors act as valves that meter fuel periodically rather than continuously, supporting combustion, power and efficiency.'] },
      { heading: 'Signs you need car fuel injector service in Dubai Investment Park', bullets: ['Rough idling', 'Poor acceleration', 'Lower fuel efficiency', 'Engine misfires', 'Failed emissions tests', 'Unusual engine noise', 'Hard starting', 'Visible black smoke'] },
      { heading: 'Fuel injector cleaning in Dubai & Abu Dhabi', paragraphs: ['Several factors can degrade engine performance, and injector wear is commonly overlooked. Our professionals combine current technology with experience to deliver fuel injector service in DIP.'] },
      { heading: 'Professional fuel injector diagnostic services', bullets: ['Electronic fuel system analysis', 'Pressure and flow testing', 'Individual injector evaluation', 'Spray pattern analysis', 'Leak detection', 'Real-time monitoring', 'Overall system efficiency assessment'] },
      { heading: 'Comprehensive cleaning solutions', bullets: ['Ultrasonic cleaning', 'Professional-grade cleaning solutions', 'Flow rate balancing', 'Spray pattern optimisation', 'Carbon deposit removal', 'Pressure regulation adjustment', 'Full system flushing', 'Individual injector servicing'] },
    ],
  },
});

svc({
  path: '/maintenance-service/', nav_label: 'Maintenance', sort_order: 17, card_image: '/images/master-mechanics-garage-car-maintenance-dubai-dip.jpg',
  title: 'Car Maintenance Services in DIP Dubai | Master Mechanics',
  meta_description: 'Affordable, expert car maintenance in DIP, Dubai by Master Mechanics – quality service, longer vehicle life and peace of mind.',
  h1: 'Car Maintenance Services in DIP, Dubai', subtitle: 'Trust Master Mechanics for premium vehicle maintenance at affordable cost.',
  content: {
    intro: ['Scheduled maintenance in DIP 2: oil, filters, plugs and inspection so the car stays reliable in Dubai heat and traffic.'],
    sections: [
      { heading: 'What is car maintenance?', paragraphs: ['Maintenance is the set of tasks that keep your vehicle running safely and lasting longer – addressing wear, preventing breakdowns and preserving performance.'],
        bullets: ['Engine diagnostics and tuning', 'Oil and filter changes', 'Brake inspection', 'Transmission care', 'Coolant checks', 'Air conditioning service', 'Tire rotation and alignment', 'Battery checks', 'Electrical diagnostics'] },
      { heading: 'Benefits of regular maintenance with Master Mechanics', bullets: [
        { title: 'Extended vehicle life', text: 'regular care can significantly extend how long your car lasts.' },
        { title: 'Improved fuel efficiency', text: 'a well-tuned car uses less fuel.' },
        { title: 'Enhanced safety', text: 'reliable braking, blowout prevention and better handling.' },
        { title: 'Maintained resale value', text: 'a documented service history helps your car’s resale value.' },
        { title: 'Reduced repair costs', text: 'early detection of faults keeps repair bills down.' },
        { title: 'Peace of mind', text: 'a lower risk of roadside breakdowns.' } ] },
      { heading: 'Why Master Mechanics for car routine service maintenance in Dubai', bullets: [
        { title: 'Expert technicians', text: 'experienced on all makes and models.' },
        { title: 'State-of-the-art equipment', text: 'advanced diagnostic equipment.' },
        { title: 'Instant quotes', text: 'compare our prices with other providers.' },
        { title: 'Trusted service', text: 'a hassle-free service experience.' } ] },
      { heading: 'Comprehensive service packages under one roof', bullets: [
        { title: 'Basic', text: 'oil change, filter replacement and basic safety checks.' },
        { title: 'Intermediate', text: 'comprehensive system checks and preventive maintenance.' },
        { title: 'Full', text: 'complete inspection and maintenance.' },
        { title: 'Custom', text: 'tailored to your vehicle’s specific requirements.' } ] },
      { heading: 'Affordable vehicle maintenance without compromising quality', paragraphs: ['Our transparent pricing shows exactly what you pay for. Schedule your maintenance check today.'] },
    ],
  },
});

svc({
  path: '/repair-service/', nav_label: 'Repair Service', sort_order: 18, card_image: '/images/master-mechanics-garage-engine-sensor-repair-dubai.jpg',
  title: 'Expert Car Repair Services in DIP Dubai | Master Mechanics',
  meta_description: 'Premium car repair in Dubai Investment Park (DIP) with certified technicians, genuine parts and fast service – Master Mechanics.',
  h1: 'Expert Auto Repair Services in DIP, Dubai', subtitle: 'One-stop shop for professional car repairs at competitive prices.',
  content: {
    intro: ['Mechanical repairs in Dubai Investment Park for everyday and specialist makes. Diagnostics first, then a written estimate.'],
    sections: [
      { heading: 'What we offer', paragraphs: ['Everything from routine adjustments to complex technical repairs, across all vehicle makes and models.'] },
      { heading: 'Our core auto repair services', bullets: ['Engine diagnostics and repair', 'Transmission service', 'Brake overhauls', 'Electrical repairs', 'AC service', 'Suspension and steering work', 'Computer diagnostics', 'Emergency repairs'] },
      { heading: 'Why choose Master Mechanics', bullets: [
        { title: 'Certified technicians', text: 'factory-trained and experienced.' },
        { title: 'Advanced diagnostic equipment', text: 'up-to-date tools for accurate fault finding.' },
        { title: 'Genuine parts', text: 'original-equipment quality parts.' },
        { title: 'Warranty protection', text: 'on repairs and replacement parts.' } ] },
      { heading: 'Our service excellence', bullets: [
        { title: 'Transparent communication', text: 'clear explanations of repairs and costs.' },
        { title: 'Quick turnaround', text: 'on-time delivery.' },
        { title: 'Customer convenience', text: 'pick-up and drop-off service.' },
        { title: '24/7 support', text: 'round-the-clock emergency support.' } ] },
      { heading: 'What you can expect', paragraphs: ['Written estimate before work, quality parts for the job, and a clear update when the car is ready.'] },
      { heading: 'Our expert car repair process', bullets: [
        { title: 'Initial vehicle assessment', text: 'we listen to the problem and do a walk-around inspection.' },
        { title: 'Detailed diagnostic report', text: 'scanners read error codes and test affected systems to find the root cause.' },
        { title: 'Repair cost estimation', text: 'parts, labour and any additional issues are costed.' },
        { title: 'Client approval', text: 'we explain findings, options, timelines and costs before any work begins.' },
        { title: 'Quality repair execution', text: 'manufacturer-approved parts and standard procedures.' },
        { title: 'Final testing and quality check', text: 'the vehicle is tested, cleaned, documented in a final report and reviewed with you before handover.' } ] },
    ],
  },
});

/* ------------------------------------------------------------------ FAQ page, gallery */
export const faqs = [
  { question: 'Can I wax or wash my car after it’s been painted?',
    answer: 'Yes, most modern refinishes are cured when they come out of the oven. Auto body shops are equipped with car-sized ovens: the materials used to paint your vehicle are cured when heated at a certain temperature for a certain amount of time. When the vehicle comes out of the booth it may feel tacky but should be a workable surface immediately, including wet sand and polish. If you just picked up your vehicle after it has been painted or repaired, you can wash and wax it at your leisure. No shop should give you a vehicle back that cannot be washed. If they say you can’t wash or wax it for any period of time, they are likely using inferior techniques or products.' },
  { question: 'Why are my car’s bumper and fender a different color?',
    answer: 'There are many reasons why bumpers and adjacent panels (fenders, quarter panels) may look like different colors. The most common is that’s the way the factory made it. Painted parts are often finished at different facilities, so mixing, environment, stirring and spraying all affect the result. Paint on a plastic bumper next to a metal part can also look slightly different, especially with pearl paint, which can change how it looks in the sun.' },
  { question: 'How often should I rotate my tires?',
    answer: 'Your tires should be rotated every other oil change, or every 6,000 miles. Neglecting to rotate tires is a major cause of premature tire wear.' },
  { question: 'Should I consider using synthetic motor oil in my vehicle?',
    answer: 'Synthetic motor oils can be a good choice for high-output, turbocharged or supercharged engines, for vehicles used for towing (especially during hot weather), and for vehicles that operate in extremely cold or hot climates. Although more expensive than mineral-based oils, synthetic motor oils can improve fuel economy and provide longer intervals between changes.' },
  { question: 'What should I do if my car starts to overheat?',
    answer: 'This is a very serious problem – if your car overheats for too long, you can damage your engine. As soon as possible, find a safe place to pull off the road and shut the engine off. Do not attempt to check the fluid level in the radiator; the hot fluid can cause severe burns. The best thing to do is have your car towed to a trusted auto repair facility.' },
];

export const gallery = [
  { image: OG_DEFAULT, alt: 'Master Mechanics Garage LLC car service workshop in Dubai Investment Park', sort_order: 0 },
  ...[
    '/images/master-mechanics-garage-workshop-dubai-dip-2.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-3.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-4.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-5.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-6.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-7.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-8.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-9.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-10.jpg',
    '/images/master-mechanics-garage-workshop-dubai-dip-11.jpg',
  ].map((image, i) => ({
    image,
    alt: `Master Mechanics Garage LLC workshop photo ${i + 2}`,
    sort_order: i + 1,
  })),
];
