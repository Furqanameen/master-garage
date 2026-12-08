const WHY = [
  'Certified, experienced technicians',
  'Modern diagnostic equipment',
  'Genuine / OEM-quality parts',
  'Transparent estimates before any work starts',
];

export function specializationPages() {
  return [
    {
      path: '/specializations/',
      type: 'specializations_index',
      nav_label: 'Specialize',
      in_menu: false,
      sort_order: 2,
      title: 'Car Specialists DIP | Makes We Service',
      meta_description: 'BMW, Mercedes, Toyota, MG, BYD and more. Independent specialists in DIP 2.',
      h1: 'Car specializations in Dubai Investment Park',
      subtitle: 'Independent service for German, Japanese, American, European and Chinese cars.',
      content: {
        keywords: 'car specialist DIP, Chinese car service Dubai, German car specialist Dubai',
        intro: [
          'We service German, Japanese, American and Chinese cars from our workshop in Dubai Investment Park 2. Choose a make for the jobs we see most in Dubai heat: AC, brakes, oil service and diagnostics.',
        ],
        groups: [
          { heading: 'German', paths: ['/bmw-service-dubai/', '/mercedes-service-dubai/', '/audi-service-dubai/', '/mini-service-dubai/', '/german-car-specialist-dip/'] },
          { heading: 'Japanese', paths: ['/toyota-service-dubai/', '/nissan-service-dubai/', '/lexus-service-dubai/', '/honda-service-dubai/', '/mitsubishi-service-dubai/', '/infiniti-service-dubai/', '/suzuki-service-dubai/', '/mazda-service-dubai/', '/japanese-car-service-dip/'] },
          { heading: 'American', paths: ['/ford-service-dubai/', '/chevrolet-service-dubai/', '/gmc-service-dubai/', '/american-car-repair-dip/'] },
          { heading: 'Chinese', paths: ['/mg-service-dubai/', '/chery-service-dubai/', '/jetour-service-dubai/', '/jac-service-dubai/', '/geely-service-dubai/', '/byd-service-dubai/', '/chinese-car-service-dip/'] },
        ],
        related: ['/services/', '/german-car-specialist-dip/', '/japanese-car-service-dip/', '/american-car-repair-dip/', '/chinese-car-service-dip/', '/booking/'],
        sections: [
          { heading: 'How we work on specialist cars', paragraphs: [
            'Cooling, AC, oil, batteries and electrics fail first in this climate. We diagnose before we quote, fit genuine or OEM-quality parts, and confirm the estimate with you before work starts.',
          ] },
          { heading: 'Related', links: ['/services/', '/maintenance-service/', '/ac-repair-service/', '/booking/', '/blog/'] },
        ],
      },
    },
    {
      path: '/german-car-specialist-dip/',
      type: 'specialization',
      nav_label: 'German specialists',
      sort_order: 90,
      card_image: '/images/master-mechanics-garage-bmw-service-dubai.jpg',
      title: 'German Car Specialist DIP | BMW Audi',
      meta_description: 'Independent BMW, Mercedes, Audi and MINI service in Dubai Investment Park.',
      h1: 'German car specialist in Dubai Investment Park',
      subtitle: 'BMW, Mercedes-Benz, Audi and MINI',
      content: {
        keywords: 'German car specialist DIP, BMW Mercedes Audi garage',
        intro: [
          'We service BMW, Mercedes-Benz, Audi and MINI in DIP 2: computer diagnostics, cooling and AC repairs, and the oils and fluids those engines need in Dubai heat.',
        ],
        sections: [
          { heading: 'Makes in this group', links: ['/bmw-service-dubai/', '/mercedes-service-dubai/', '/audi-service-dubai/', '/mini-service-dubai/'] },
          { heading: 'Typical German-car jobs in DIP', bullets: [
            'Cooling system and water-pump checks',
            'Oil leaks from gaskets and valve covers',
            'AC compressor and condenser performance',
            'Battery, modules and coding after replacements',
            'DSG / automatic gearbox service',
          ] },
          { heading: 'Why this workshop', bullets: WHY },
          { heading: 'Related', links: ['/specializations/', '/car-computer-diagnostics/', '/ac-repair-service/', '/blog/auto-service/bmw-car-servicing-in-dubai-keep-your-bmw-in-top-condition/'] },
        ],
        related: ['/bmw-service-dubai/', '/mercedes-service-dubai/', '/audi-service-dubai/', '/specializations/'],
      },
      faq: [
        { q: 'Do I need the dealer for a BMW, Mercedes or Audi?', a: 'Not for routine service and most repairs. Keep records and use the correct-spec parts and oils. If the car is under warranty, check those terms first.' },
        { q: 'Can you read German-car fault codes?', a: 'Yes. We scan the car, confirm the cause with tests, and explain the repair before work starts.' },
      ],
    },
    {
      path: '/japanese-car-service-dip/',
      type: 'specialization',
      nav_label: 'Japanese specialists',
      sort_order: 91,
      card_image: '/images/master-mechanics-garage-toyota-service-dubai.jpg',
      title: 'Japanese Car Service DIP | Toyota',
      meta_description: 'Toyota, Nissan, Lexus, Honda, Mitsubishi, Infiniti, Suzuki and Mazda in DIP.',
      h1: 'Japanese car service in Dubai Investment Park',
      subtitle: 'Toyota, Nissan, Lexus, Honda and more',
      content: {
        keywords: 'Japanese car service DIP, Toyota garage Dubai',
        intro: [
          'Japanese SUVs and saloons are daily drivers across South Dubai. We service Toyota, Nissan, Lexus, Honda, Mitsubishi, Infiniti, Suzuki and Mazda — with extra attention to AC, CVT/automatic fluid and suspension wear in the heat.',
        ],
        sections: [
          { heading: 'Makes in this group', links: ['/toyota-service-dubai/', '/nissan-service-dubai/', '/lexus-service-dubai/', '/honda-service-dubai/', '/mitsubishi-service-dubai/', '/infiniti-service-dubai/', '/suzuki-service-dubai/', '/mazda-service-dubai/'] },
          { heading: 'Typical Japanese-car jobs', bullets: [
            'AC performance in extreme heat',
            'CVT and automatic transmission fluid service',
            'Brake and suspension wear on SUVs and pick-ups',
            'Scheduled oil, filter and spark-plug service',
          ] },
          { heading: 'Why this workshop', bullets: WHY },
          { heading: 'Related', links: ['/specializations/', '/maintenance-service/', '/ac-repair-service/', '/oil-change-service/'] },
        ],
        related: ['/toyota-service-dubai/', '/nissan-service-dubai/', '/specializations/'],
      },
      faq: [
        { q: 'Do you service Land Cruiser and Patrol?', a: 'Yes. Both are common in DIP. See the Toyota and Nissan specialist pages for model notes.' },
      ],
    },
    {
      path: '/american-car-repair-dip/',
      type: 'specialization',
      nav_label: 'American specialists',
      sort_order: 92,
      card_image: '/images/master-mechanics-garage-chevrolet-service-dubai.jpg',
      title: 'American Car Repair DIP | Ford GMC',
      meta_description: 'Ford, Chevrolet and GMC service and repair in Dubai Investment Park.',
      h1: 'American car repair in Dubai Investment Park',
      subtitle: 'Ford, Chevrolet and GMC',
      content: {
        keywords: 'American car repair DIP, Ford GMC garage Dubai',
        intro: [
          'Heavy SUVs and trucks need stronger brakes, cooling and AC. We service Ford, Chevrolet and GMC from our DIP 2 workshop with estimates before any work starts.',
        ],
        sections: [
          { heading: 'Makes in this group', links: ['/ford-service-dubai/', '/chevrolet-service-dubai/', '/gmc-service-dubai/'] },
          { heading: 'Typical American-car jobs', bullets: [
            'AC and rear-climate performance on large SUVs',
            'Brake pads and discs on heavier vehicles',
            'Transmission service and diagnostics',
            'Battery and charging checks in the heat',
          ] },
          { heading: 'Why this workshop', bullets: WHY },
          { heading: 'Related', links: ['/specializations/', '/car-brake-service/', '/ac-repair-service/', '/car-gearbox-transmission-service/'] },
        ],
        related: ['/ford-service-dubai/', '/gmc-service-dubai/', '/specializations/'],
      },
      faq: [
        { q: 'Can you work on F-150, Tahoe and Yukon?', a: 'Yes. Those models are listed on the Ford, Chevrolet and GMC pages.' },
      ],
    },
    {
      path: '/chinese-car-service-dip/',
      type: 'specialization',
      nav_label: 'Chinese specialists',
      sort_order: 93,
      card_image: '/images/master-mechanics-garage-mg-service-dubai.jpg',
      title: 'Chinese Car Service DIP | MG BYD',
      meta_description: 'MG, Chery, Jetour, JAC, Geely and BYD service in Dubai Investment Park.',
      h1: 'Chinese car service in Dubai Investment Park',
      subtitle: 'MG, Chery, Jetour, JAC, Geely and BYD',
      content: {
        keywords: 'Chinese car service Dubai, MG service DIP, BYD garage Dubai',
        intro: [
          'Chinese brands are everywhere on Dubai roads now. We repair MG, Chery, Jetour, JAC, Geely and BYD from our DIP 2 workshop: AC, brakes, suspension, scheduled maintenance and diagnostics. Parts are fitted as part of the job, with a written estimate before work starts.',
        ],
        sections: [
          { heading: 'Makes in this group', links: ['/mg-service-dubai/', '/chery-service-dubai/', '/jetour-service-dubai/', '/jac-service-dubai/', '/geely-service-dubai/', '/byd-service-dubai/'] },
          { heading: 'Typical Chinese-car jobs in Dubai', bullets: [
            'AC that loses cooling after sitting in the sun',
            'Brake pads, discs and fluid on city and highway cars',
            'Oil, filters and scheduled service on petrol and hybrid models',
            'Suspension knocks and tyre wear on SUVs',
            '12V battery and charging issues in the heat',
            'Scan diagnostics when a warning light stays on',
          ] },
          { heading: 'Why this workshop', bullets: WHY },
          { heading: 'Related', links: ['/specializations/', '/services/', '/ac-repair-service/', '/maintenance-service/', '/car-brake-service/', '/booking/'] },
        ],
        related: ['/mg-service-dubai/', '/byd-service-dubai/', '/chery-service-dubai/', '/specializations/', '/services/'],
      },
      faq: [
        { q: 'Do you service MG, Chery and BYD?', a: 'Yes. Those makes have their own pages under Specialize. Book in DIP 2 or WhatsApp the plate and the fault.' },
        { q: 'Can you work on BYD electric models?', a: 'We handle cabin AC, brakes, tyres, 12V battery checks and inspections. For high-voltage battery pack work we will tell you honestly if the job needs a specialist dealer tool set.' },
        { q: 'Do you sell spare parts separately?', a: 'No. We are a repair workshop. Genuine or OEM-quality parts are fitted during the service or repair, not sold as a standalone counter.' },
      ],
    },
  ];
}
