const HOURS = `Monday to Saturday, 9 AM to 7 PM`;
const WHATSAPP = `+971 58 621 9014`;

// Anchor text for in-body links. Every path here is a keep URL (not a redirect).
const LABELS = {
  '/services/': `full service list`,
  '/specializations/': `car make specialists`,
  '/about/': `about the workshop`,
  '/contact/': `contact page`,
  '/faq/': `car service FAQ`,
  '/areas-we-serve/': `areas we serve`,
  '/booking/': `booking page`,
  '/maintenance-service/': `car maintenance service`,
  '/engine-repair-service/': `engine repair`,
  '/ac-repair-service/': `car AC repair`,
  '/car-electrical-repair/': `car electrical repair`,
  '/car-brake-service/': `brake service`,
  '/suspension-and-steering-repair/': `suspension and steering repair`,
  '/wheel-alignment-and-tire-balancing/': `wheel alignment and tyre balancing`,
  '/car-denting-painting-service/': `denting and painting`,
  '/car-detailing-ceramic-coating/': `detailing and ceramic coating`,
  '/car-overheating-repair/': `overheating diagnosis`,
  '/car-radiator-repair/': `radiator repair`,
  '/water-pump-replacement/': `water pump replacement`,
  '/thermostat-replacement/': `thermostat replacement`,
  '/coolant-flush-service/': `coolant flush`,
  '/check-engine-light-diagnostics/': `check-engine light diagnostics`,
  '/pre-purchase-car-inspection/': `pre-purchase inspection`,
  '/pickup-and-drop-off-car-service/': `pick-up and drop-off enquiries`,
  '/oil-change-service/': `oil change`,
  '/car-battery-replacement/': `battery replacement`,
  '/car-gearbox-transmission-service/': `gearbox and transmission service`,
  '/clutch-repair-service/': `clutch repair`,
  '/timing-belt-replacement/': `timing belt replacement`,
  '/injector-cleaning-service/': `injector cleaning`,
  '/ecu-programming-service/': `ECU programming`,
  '/rta-vehicle-inspection-service/': `RTA inspection preparation`,
  '/car-key-programming/': `car key programming`,
  '/german-car-specialist-dip/': `German car specialist`,
  '/japanese-car-service-dip/': `Japanese car service`,
  '/american-car-repair-dip/': `American car repair`,
  '/chinese-car-service-dip/': `Chinese car service`,
  '/car-service-dubai-investment-park/': `car service in Dubai Investment Park`,
  '/car-service-jebel-ali/': `car service for Jebel Ali`,
  '/car-service-green-community/': `car service for Green Community`,
  '/car-service-dubai-south/': `car service for Dubai South`,
  '/car-service-arabian-ranches/': `car service for Arabian Ranches`,
};

function lnk(path, text) {
  return `[${text || LABELS[path] || path}](${path})`;
}

const PICKUP_ASK = `Ask on WhatsApp ${WHATSAPP} whether pick-up is available from your area, including timing and any charge.`;

function fitMeta(meta = '') {
  let m = String(meta).replace(/\s+/g, ' ').trim();
  const hasPhone = m.includes(WHATSAPP);
  if (m.length < 140 && !hasPhone) {
    const padded = `${m.replace(/[.\s]+$/, '')}. WhatsApp ${WHATSAPP} to book.`;
    const short = `${m.replace(/[.\s]+$/, '')}. WhatsApp ${WHATSAPP}.`;
    if (padded.length <= 160) m = padded;
    else if (short.length <= 160) m = short;
  }
  if (m.length > 160) {
    let cut = m.slice(0, 160);
    const lastSpace = cut.lastIndexOf(' ');
    if (lastSpace > 120) cut = cut.slice(0, lastSpace);
    cut = cut.replace(/[\s,;:\-–—]+$/, '');
    m = /[.!?]$/.test(cut) ? cut : `${cut}.`;
  }
  return m;
}

function infoPage({ title, meta, h1, subtitle, intro, sections, faq, related }) {
  return {
    title,
    meta_description: fitMeta(meta),
    h1,
    subtitle,
    content: { intro, sections, ...(related?.length ? { related } : {}) },
    faq,
  };
}

const sectionHeadingSets = [
  [`Signs to notice`, `What we check`, `Repair work and decisions`, `Dubai driving conditions`, `Before the car leaves`],
  [`Start with the symptoms`, `Diagnosis at the workshop`, `What the job may include`, `Heat, dust and traffic`, `Checks after the work`],
  [`When to book the car in`, `Finding the actual fault`, `How we carry out the work`, `What matters in Dubai`, `Looking after the repair`],
];

const DEFAULT_RELATED = [`/maintenance-service/`, `/check-engine-light-diagnostics/`, `/ac-repair-service/`, `/car-brake-service/`];

function servicePage(spec, index) {
  const headings = sectionHeadingSets[index % sectionHeadingSets.length];
  const servicePaths = new Set(serviceSpecs.map((s) => s.path));
  const rel = [...new Set([...spec.related.filter((p) => servicePaths.has(p)), ...DEFAULT_RELATED])].filter((p) => p !== spec.path);
  const other = spec.related.find((p) => !servicePaths.has(p) && p !== spec.path) || `/specializations/`;
  const signs = {
    heading: headings[0],
    paragraphs: [
      `${spec.problem} A change in the way the car starts, sounds, steers, stops or responds is useful information. Tell us when it happens, whether the engine is hot or cold, and whether a warning appeared. That detail often saves diagnostic time.`,
    ],
    bullets: spec.signs,
  };
  const diagnosis = {
    heading: headings[1],
    paragraphs: [
      `${spec.check} We do not treat a fault code, noise or stain as proof that one named part has failed. The surrounding system must be checked as well. You receive an explanation of the finding and an estimate before extra work starts.`,
      `Where a model needs a special test routine, fluid specification, coding step or tightening procedure, we use the vehicle information available for that car. If access, previous repairs or a second fault changes the job, we stop and discuss it rather than quietly adding work. Related systems are covered on our ${lnk(rel[2])} page.`,
    ],
  };
  const work = {
    heading: headings[2],
    paragraphs: [
      `${spec.work} The exact scope depends on inspection, so we separate confirmed work from optional maintenance. Removed parts and nearby connections are checked while access is open, but nothing unrelated is added without approval.`,
    ],
    bullets: spec.jobs,
  };
  const dubai = {
    heading: headings[3],
    paragraphs: [
      `${spec.dubai} High ambient temperature, fine dust and long periods in slow traffic can expose weak cooling, electrical and rubber parts sooner than gentle driving in a cooler country. That does not mean every car needs shorter intervals; the owner's manual, actual condition and use of the car still guide the decision.`,
      `A vehicle that spends its week on short trips may show different wear from one used mainly on Sheikh Zayed Road or Emirates Road. We look at the car in front of us instead of applying one maintenance rule to every driver.`,
    ],
  };
  const finish = {
    heading: headings[4],
    paragraphs: [
      `${spec.after} We check for leaks, loose connections and warning lights related to the job. A road test is used when it is safe and relevant. We then explain what was completed, what can wait, and any symptom that should bring the car back for another look.`,
      `Keep invoices and note the mileage or date of the work. If the same symptom returns, contact us with the conditions in which it happened. That gives the workshop a useful starting point and avoids replacing parts by guesswork. Ask on WhatsApp ${WHATSAPP} or use the ${lnk('/booking/')} to arrange an inspection. You can also browse the ${lnk('/services/')} or see the ${lnk(other)}.`,
    ],
  };
  const orders = [
    [signs, diagnosis, work, dubai, finish],
    [diagnosis, signs, dubai, work, finish],
    [signs, dubai, diagnosis, work, finish],
  ];
  const faq = [
    ...spec.faq,
    {
      q: `How long does ${spec.short.toLowerCase()} take?`,
      a: `Timing depends on the diagnosis, parts availability and access on the model. We can give a better indication after seeing the car. Message the make, model, year and symptoms to ${WHATSAPP}.`,
    },
    {
      q: `Will you quote before starting the ${spec.short.toLowerCase()}?`,
      a: `Yes. We inspect first and explain the confirmed work. If dismantling reveals another fault, we ask before extending the job. Prices depend on the vehicle and parts choice, so message ${WHATSAPP} with the model and symptoms and we will tell you what to expect from the inspection.`,
    },
    {
      q: `Do you work on my make and model?`,
      a: `We handle a broad mix of German, Japanese, American and Chinese vehicles. Some procedures need model-specific equipment or data, so send the VIN or exact model when booking and we will confirm support.`,
    },
    {
      q: `Can Dubai heat or traffic make this problem worse?`,
      a: `Heat and stop-start use can increase load on cooling, AC, batteries, fluids and rubber components. Dust can also block filters and heat exchangers. The inspection will show whether those conditions contributed to your particular fault.`,
    },
  ].slice(0, 6);
  return infoPage({
    title: spec.title,
    meta: spec.meta,
    h1: spec.h1,
    subtitle: spec.subtitle,
    intro: [
      `${spec.intro} At Master Mechanics Garage LLC in DIP 2, the job starts with the symptom and a proper inspection. We explain what we can confirm, what still needs testing and what can safely wait.`,
      `Bring any warning-light photo, recent invoice or note about when the problem occurs. That history can separate a recurring fault from normal maintenance and helps us avoid unnecessary parts. If the symptoms overlap, see ${lnk(rel[0])} and ${lnk(rel[1])}.`,
    ],
    sections: orders[index % orders.length],
    faq,
    related: spec.related,
  });
}

function brandPage(spec) {
  const g = spec.group;
  const services = [
    [`/maintenance-service/`, `${g} scheduled maintenance`],
    [`/check-engine-light-diagnostics/`, `${g} computer diagnostics`],
    [`/ac-repair-service/`, `${g} AC repair`],
    [`/car-brake-service/`, `${g} brake service`],
    [`/car-electrical-repair/`, `${g} electrical repair`],
    [`/car-gearbox-transmission-service/`, `${g} gearbox & transmission`],
    [`/car-overheating-repair/`, `${g} cooling & overheating`],
    [`/oil-change-service/`, `${g} oil change`],
    [`/suspension-and-steering-repair/`, `${g} suspension & steering`],
    [`/car-battery-replacement/`, `${g} battery replacement`],
  ];
  const common = spec.commonIssues || spec.issues;
  return infoPage({
    title: spec.title,
    meta: spec.meta,
    h1: spec.h1,
    subtitle: spec.subtitle,
    intro: [
      `${spec.intro} At Master Mechanics Garage LLC in Dubai Investment Park 2, ${g} cars are inspected before we quote. We scan relevant modules when needed, explain the finding in plain language, and only then discuss parts and labour.`,
      `Master Mechanics is an independent DIP 2 workshop — not a dealership counter. Engine, gearbox, model year, mileage and how the car is used in Dubai all matter. Share the VIN when coding, keys or uncommon parts may be needed. Book through the ${lnk('/booking/')} or WhatsApp ${WHATSAPP}.`,
    ],
    sections: [
      {
        heading: `Why choose Master Mechanics for ${g} cars`,
        paragraphs: [
          `Drivers compare workshops on process, not slogans. Our ${g} work starts with diagnosis, a written estimate and your approval before repair — so you know what is urgent, what can wait, and which parts option you are approving.`,
        ],
        bullets: [
          `${g}-focused inspection with scan tools where the systems need them`,
          `Written estimates before labour starts`,
          `Genuine or OEM-quality parts options explained clearly`,
          `Dubai heat, dust and traffic considered in the checks`,
          `Road test when it is safe and relevant`,
          `WhatsApp updates while the car is in the bay`,
        ],
      },
      {
        heading: `Common ${g} issues we fix in Dubai`,
        paragraphs: [
          `These are the complaints ${g} drivers bring most often to our DIP 2 workshop. A code or noise is a starting point — we still test the related system before recommending parts.`,
        ],
        bullets: common,
      },
      {
        heading: `${g} makes we service`,
        paragraphs: [
          `${spec.models} Each range can use different engines, gearboxes and electronics under the same badge, so we check the exact vehicle rather than a generic package.`,
        ],
        bullets: spec.makes,
      },
      {
        heading: `Our ${g} services at the DIP 2 workshop`,
        paragraphs: [
          `Open the Master Mechanics service page that matches the symptom, then message us with the exact model. These pages explain the workshop process for each job type.`,
        ],
        bullets: services.map(([href, label]) => lnk(href, label)),
      },
      {
        heading: `Service process`,
        bullets: [
          `1. Book — WhatsApp ${WHATSAPP} or use the ${lnk('/booking/')}`,
          `2. Inspect & diagnose — visual checks plus module scans where required`,
          `3. Approve & repair — work starts after you approve parts and labour`,
          `4. Quality check & handover — related systems checked; notes for the next service`,
        ],
        paragraphs: [
          `If a second fault appears after dismantling, we stop and ask before extending the job. That keeps the estimate honest and avoids surprise extras.`,
        ],
      },
      {
        heading: `${g} repair guide for DIP Dubai drivers`,
        paragraphs: [
          `Driving a ${g} car in Dubai means high ambient temperature, fine dust and long stretches of slow traffic. Cooling, cabin AC, batteries, brakes and rubber parts take continuous load. At Master Mechanics we connect symptoms to measured checks — live data, pressure tests, wear patterns and road behaviour — instead of swapping parts by guesswork.`,
          `Many owners search for ${g} repair in DIP after a warning light, rough shift, weak AC, overheating or an unusual noise. Those signs can look minor at first and still point to fluid degradation, sensor drift, vacuum leaks or heat-related stress. We group findings into immediate, short-term and planned items so you can manage cost without ignoring safety.`,
          `For ${g} maintenance in Dubai Investment Park, intervals should match real UAE use, not only brochure conditions. Fluids, filters, belts and seals can age faster in heat and dust. We emphasise coolant health, brake condition, battery load and AC output so daily commuting between DIP, Jebel Ali and nearby areas is more reliable.`,
          `Whether you need a routine ${lnk('/maintenance-service/', 'service')}, ${lnk('/check-engine-light-diagnostics/', 'diagnostics')} or a mechanical repair, you get technician-led support from booking to handover. Message early if the car is losing power, overheating or showing flashing warnings — waiting often turns a contained fault into a larger job.`,
        ],
      },
      {
        heading: `Areas we serve from DIP 2`,
        paragraphs: [
          `Master Mechanics Garage LLC serves drivers from ${lnk('/car-service-dubai-investment-park/', 'Dubai Investment Park')}, ${lnk('/car-service-jebel-ali/', 'Jebel Ali')}, ${lnk('/car-service-green-community/', 'Green Community')}, ${lnk('/car-service-dubai-south/', 'Dubai South')}, ${lnk('/car-service-arabian-ranches/', 'Arabian Ranches')} and other communities listed on ${lnk('/areas-we-serve/')}. Ask on WhatsApp ${WHATSAPP} about ${lnk('/pickup-and-drop-off-car-service/', 'pick-up and drop-off')} for your area.`,
        ],
      },
    ],
    faq: [
      { q: `How much does ${g} service cost in Dubai?`, a: `Cost depends on the exact model, mileage, fluids and parts required. Master Mechanics provides a written estimate after inspection so you can approve each item before work begins.` },
      { q: `Do you use genuine ${g} parts?`, a: `We explain genuine or suitable OEM-quality options for the job and quote the selected option before ordering. Availability varies by make and part.` },
      { q: `Are you an authorised ${g} dealer?`, a: `No. Master Mechanics Garage LLC is an independent workshop in DIP 2. We service many ${g} models with the tools and data available for the job, and we confirm model support before booking special procedures.` },
      { q: `How long does ${g} diagnostics take?`, a: `Simple scans can be quick; proving a root cause may need live data, mechanical tests or a road check. We give a clearer time once we see the car and the symptom.` },
      { q: `Do you provide pick-up near DIP?`, a: `${PICKUP_ASK}` },
      { q: `Can you handle major ${g} repairs?`, a: `We handle a wide range of mechanical, electrical, cooling, brake and maintenance work. If a job needs equipment or access we do not have for that VIN, we tell you before you leave the car.` },
      { q: `What should I send when booking?`, a: `WhatsApp ${WHATSAPP} with make, exact model, year, VIN when available, mileage and a clear description or photo of the symptom.` },
    ],
    related: spec.related,
  });
}

function areaPage(spec) {
  return infoPage({
    title: spec.title,
    meta: spec.meta,
    h1: spec.h1,
    subtitle: spec.subtitle,
    intro: [
      `${spec.intro} Master Mechanics Garage LLC works from DIP 2, so the repair itself is completed in a full workshop rather than in a car park. Drivers can book ${lnk('/maintenance-service/', 'routine servicing')}, fault diagnosis and mechanical repair.`,
      `Send the car details and symptoms before travelling. We can confirm a suitable time and likely inspection needs on WhatsApp, and you can ask about ${lnk('/pickup-and-drop-off-car-service/', 'pick-up and drop-off')} from ${spec.area}, including timing and any charge. To start a booking, use the ${lnk('/booking/')}.`,
    ],
    sections: [
      {
        heading: spec.headings[0],
        paragraphs: [
          `${spec.local} Travel time changes with Dubai traffic, so check navigation before leaving and allow for busy periods. The exact route is best confirmed from your starting point rather than by a fixed distance claim.`,
          `Message ${WHATSAPP} and we will send the workshop location pin. Drivers from other communities can see the full list of ${lnk('/areas-we-serve/')}.`,
        ],
      },
      {
        heading: spec.headings[1],
        bullets: [
          `Scheduled maintenance, oil and filter service`,
          `AC performance checks and cooling repairs`,
          `Brake, suspension, steering and wheel-alignment work`,
          `Engine, transmission, electrical and warning-light diagnosis`,
          `Pre-purchase and RTA inspection preparation`,
        ],
        paragraphs: [
          `A booking description is not a diagnosis. We inspect the vehicle and explain the likely cause before replacing parts. If the repair needs model-specific equipment or a part that must be ordered, we confirm that before committing to a completion time. Cooling complaints are covered under ${lnk('/ac-repair-service/')}, and stopping problems under ${lnk('/car-brake-service/')}.`,
        ],
      },
      {
        heading: spec.headings[2],
        paragraphs: [
          `${spec.driving} Summer heat can reveal a weak battery, marginal AC or cooling-system leak. Dust loads air and cabin filters, and repeated braking in traffic affects pads and fluid. We check condition and service history instead of recommending work only because the car is driven in Dubai.`,
          `If the temperature gauge rises, an oil-pressure warning appears, the brake pedal changes suddenly or a warning light flashes with loss of power, stop safely and ask for advice before continuing.`,
        ],
      },
      {
        heading: spec.headings[3],
        paragraphs: [
          `WhatsApp ${WHATSAPP} with the registration or VIN, mileage, model, requested service and any photos or dashboard messages. We will confirm the appointment and tell you what to bring.`,
          `Estimates are based on inspection. Once the car has been checked we explain the confirmed work, the parts options and anything that can wait, and we ask before extending the job.`,
        ],
      },
    ],
    faq: [
      { q: `Do you serve drivers in ${spec.area}?`, a: `Yes. The workshop is in DIP 2 and accepts bookings from ${spec.area}. Message first so we can schedule the inspection and share the location.` },
      { q: `Can you collect my car from ${spec.area}?`, a: `${PICKUP_ASK} Send the exact location and the condition of the vehicle.` },
      { q: `Can I wait while the car is checked?`, a: `Ask on WhatsApp ${WHATSAPP} about waiting arrangements when you book, along with how long the first inspection is likely to take.` },
      { q: `Do I need an appointment?`, a: `An appointment is recommended, especially for diagnosis or work needing parts. It lets us allocate workshop time and check model support.` },
      { q: `What cars do you service?`, a: `We handle many German, Japanese, American and Chinese vehicles. Send the exact model and VIN for procedures that may need special tools or software.` },
      { q: `How do I get the workshop location?`, a: `Message ${WHATSAPP} and we will send the location pin. Use live navigation from your starting point in ${spec.area}.` },
    ],
    related: spec.related,
  });
}

const generalPages = {
  '/': infoPage({
    title: `Car Service in DIP 2 Dubai | Master Mechanics`,
    meta: `Independent car service and repair workshop in DIP 2 for AC, brakes, engines, electrical faults and maintenance.`,
    h1: `Car Service and Repair in DIP 2`,
    subtitle: `Straight answers, careful diagnosis and practical repairs from an independent Dubai workshop.`,
    intro: [
      `Master Mechanics Garage LLC is a car workshop in Dubai Investment Park 2 for scheduled maintenance, diagnostics and repair. We work on everyday cars, family SUVs, work vehicles and performance models across German, Japanese, American and Chinese makes.`,
      `A useful garage visit starts with facts. Tell us what changed, when it happens and whether another workshop has already fitted parts. We inspect the car, explain the confirmed problem and provide an estimate before moving beyond the agreed work. Browse the ${lnk('/services/')} to find the closest match.`,
    ],
    sections: [
      {
        heading: `Workshop services under one roof`,
        paragraphs: [
          `You can book engine and gearbox diagnosis, ${lnk('/ac-repair-service/', 'AC repair')}, electrical fault-finding, ${lnk('/car-brake-service/', 'brakes')}, suspension, steering, wheel alignment, cooling-system work, body repair and detailing. Routine visits cover oil, filters, fluids and the checks appropriate to the car's schedule.`,
          `We do not assume that a dashboard code names the failed part. Mechanical and electrical systems interact, so testing may include live data, pressure checks, wiring measurements, visual inspection and a road test.`,
        ],
      },
      {
        heading: `Built around Dubai driving`,
        paragraphs: [
          `Dubai heat works the battery, cooling system and cabin AC hard. Dust gathers in filters and heat exchangers, while stop-start traffic adds heat to brakes, engines and transmissions. These conditions deserve attention, but the actual vehicle condition and manufacturer's information still guide the repair.`,
          `If a temperature or oil-pressure warning appears, or the car loses braking or steering assistance, stop safely. Continuing to drive can turn a manageable fault into wider damage.`,
        ],
      },
      {
        heading: `Makes and jobs we handle`,
        bullets: [
          `German cars including BMW, Mercedes-Benz, Audi and MINI`,
          `Japanese cars including Toyota, Nissan, Lexus, Honda, Mitsubishi, Infiniti, Suzuki and Mazda`,
          `American vehicles including Ford, Chevrolet and GMC`,
          `Chinese makes including MG, Chery, Jetour, JAC, Geely and BYD`,
        ],
        paragraphs: [
          `Model support can depend on the exact system and procedure. Send the VIN for programming, key work or uncommon parts so we can confirm capability instead of making a broad promise. See the ${lnk('/specializations/')} for each group of makes.`,
        ],
      },
      {
        heading: `Plan your visit`,
        paragraphs: [
          `WhatsApp ${WHATSAPP} with your model, year, mileage and the service or symptom. Photos of warning messages or leaks are helpful. You can also use the ${lnk('/booking/')}.`,
          `Parts, labour time and availability vary by car, so we inspect before giving an estimate, and any additional work is discussed first. If bringing the car is difficult, ${PICKUP_ASK.charAt(0).toLowerCase()}${PICKUP_ASK.slice(1)} We also welcome drivers from across the ${lnk('/areas-we-serve/')}.`,
        ],
      },
    ],
    faq: [
      { q: `How can I book?`, a: `WhatsApp ${WHATSAPP} with the car details, mileage and reason for the visit.` },
      { q: `Do you quote before repair?`, a: `We inspect and explain the work first. If another fault appears during dismantling, we ask before extending the job.` },
      { q: `Which car makes do you handle?`, a: `We work on many German, Japanese, American and Chinese vehicles. Send the exact model or VIN when booking so model-specific support can be confirmed.` },
      { q: `Can you collect my car?`, a: `${PICKUP_ASK} Send a map pin and tell us whether the car is safe to drive.` },
      { q: `What should I send before the visit?`, a: `Send the make, model, year, mileage, a short description of the symptom and photos of any warning light or leak to ${WHATSAPP}.` },
    ],
    related: [`/services/`, `/specializations/`, `/maintenance-service/`, `/areas-we-serve/`, `/contact/`],
  }),

  '/services/': infoPage({
    title: `Car Repair Services in DIP 2 | Master Mechanics`,
    meta: `Explore maintenance, diagnostics, AC, brakes, engine, gearbox, electrical and body repair services at our DIP 2 workshop.`,
    h1: `Car Repair and Maintenance Services`,
    subtitle: `From a routine oil change to difficult fault-finding, start with a proper inspection.`,
    intro: [
      `Our DIP 2 workshop covers routine maintenance and mechanical, electrical, cooling, AC and body repairs. The service list helps you find the right starting point; it is not a substitute for inspecting the car.`,
      `Describe the symptom in your own words. A knock, vibration or warning light can have several causes, and replacing the most common part without testing often wastes money. If you are unsure where to begin, message ${WHATSAPP} or use the ${lnk('/booking/')}.`,
    ],
    sections: [
      { heading: `Maintenance and inspections`, paragraphs: [`Book ${lnk('/maintenance-service/', 'scheduled servicing')}, an ${lnk('/oil-change-service/')}, a ${lnk('/pre-purchase-car-inspection/')} or ${lnk('/rta-vehicle-inspection-service/')} before a technical inspection. We use the interval and specifications for the exact car where available, then report current wear separately from due maintenance.`], bullets: [`Oil and filter changes`, `Periodic maintenance`, `Pre-purchase inspections`, `RTA inspection preparation`] },
      { heading: `Mechanical systems`, paragraphs: [`Engine, gearbox, clutch, brake, steering and suspension faults need different checks. Start with ${lnk('/engine-repair-service/')}, the ${lnk('/car-gearbox-transmission-service/')}, ${lnk('/clutch-repair-service/')}, ${lnk('/car-brake-service/')} or ${lnk('/suspension-and-steering-repair/')}. We listen to the complaint, inspect related components and quote the confirmed scope before repair.`], bullets: [`Engine and cooling repair`, `Transmission and clutch work`, `Brakes, suspension and steering`, `Wheel alignment and balancing`] },
      { heading: `Electrical, AC and programming`, paragraphs: [`A scan gives direction, not a complete diagnosis. Battery, charging, wiring, sensors and control units may need separate tests, whether the job is ${lnk('/car-electrical-repair/')}, ${lnk('/check-engine-light-diagnostics/')} or ${lnk('/ac-repair-service/')}. ${lnk('/ecu-programming-service/')} and ${lnk('/car-key-programming/')} are confirmed against the exact model.`], bullets: [`Electrical fault-finding`, `Check-engine diagnostics`, `AC leak and performance testing`, `ECU and key programming for supported vehicles`] },
      { heading: `Body care and practical support`, paragraphs: [`${lnk('/car-denting-painting-service/', 'Denting and painting')} and ${lnk('/car-detailing-ceramic-coating/', 'detailing and ceramic coating')} are assessed from the actual finish and damage. ${PICKUP_ASK} More detail is on the ${lnk('/pickup-and-drop-off-car-service/', 'pick-up and drop-off page')}.`] },
    ],
    faq: [
      { q: `How do I choose the correct service?`, a: `Choose the page closest to the symptom, then describe what the car is doing. We can redirect the booking after an initial inspection.` },
      { q: `Can I ask for several jobs in one visit?`, a: `Yes. Send the full list when booking so enough inspection time can be allowed.` },
      { q: `Do you provide a price online?`, a: `Vehicle specifications, condition, access and parts choice all affect the estimate. Message ${WHATSAPP} with the model and symptoms and we will explain what the inspection will cover.` },
      { q: `Can you order parts before I arrive?`, a: `Sometimes, after the VIN and required part are confirmed. Ask on WhatsApp ${WHATSAPP} about the part you need and whether anything is required in advance.` },
      { q: `Are diagnostics charged?`, a: `Ask on WhatsApp ${WHATSAPP} about diagnostic charges for your symptom before you bring the car in, including whether any amount counts toward the repair.` },
    ],
    related: [`/maintenance-service/`, `/engine-repair-service/`, `/ac-repair-service/`, `/car-electrical-repair/`, `/car-brake-service/`],
  }),

  '/specializations/': infoPage({
    title: `Car Make Specialists in DIP 2 | Master Mechanics`,
    meta: `Independent service for German, Japanese, American and Chinese cars at Master Mechanics Garage in DIP 2, Dubai.`,
    h1: `Car Makes We Service in DIP`,
    subtitle: `Independent maintenance and repair based on the exact model, system and fault.`,
    intro: [
      `Different makes use different service procedures, fluids, electronics and parts catalogues. Our specialization hubs group the vehicles we commonly discuss with Dubai drivers, while the actual booking is confirmed from the exact model and VIN.`,
      `Not every job on every model is identical. Programming, security systems and unusual repairs may need specific access or tools, so those capabilities are checked before the car is booked. Start a request on the ${lnk('/booking/')} or browse the ${lnk('/services/')}.`,
    ],
    sections: [
      { heading: `German vehicles`, paragraphs: [`BMW, Mercedes-Benz, Audi and MINI owners can book maintenance, cooling, AC, brakes, suspension, transmission and electrical diagnosis. See the ${lnk('/german-car-specialist-dip/')} page for the details, and send the VIN so model-specific work can be confirmed.`] },
      { heading: `Japanese makes`, paragraphs: [`We service Toyota, Nissan, Lexus, Honda, Mitsubishi, Infiniti, Suzuki and Mazda vehicles, from daily saloons to SUVs and pickups. The schedule and fluid specification depend on the exact powertrain; see ${lnk('/japanese-car-service-dip/')}.`] },
      { heading: `American cars and trucks`, paragraphs: [`Ford, Chevrolet and GMC vehicles can be booked for AC, brakes, suspension, engine, electrical and transmission checks. Size, engine and parts availability can affect workshop time. Read more under ${lnk('/american-car-repair-dip/')}.`] },
      { heading: `Chinese car service`, paragraphs: [`We accept enquiries for MG, Chery, Jetour, JAC, Geely and BYD. Newer platforms change quickly, so software access, high-voltage work and uncommon parts must be confirmed. For hybrid or electric battery work, ask on WhatsApp ${WHATSAPP} with the model and VIN before booking. Details are on the ${lnk('/chinese-car-service-dip/')} page.`] },
      { heading: `A make badge is only the start`, paragraphs: [`Dubai heat, dust and traffic affect all cars, but they do not create the same fault in every model. We combine the driver's description with inspection and testing, beginning with ${lnk('/maintenance-service/')} or ${lnk('/check-engine-light-diagnostics/')} where that fits. Message ${WHATSAPP} to talk through your car.`] },
    ],
    faq: [
      { q: `Is Master Mechanics a dealer?`, a: `No. We are an independent workshop in DIP 2.` },
      { q: `Can you service a car under warranty?`, a: `Warranty conditions vary. Check the vehicle or provider terms before authorising independent work.` },
      { q: `Do you have dealer-level software for every make?`, a: `Support depends on the make and the procedure. Ask on WhatsApp ${WHATSAPP} about the tools and software for your car, and we confirm support for the requested procedure before booking.` },
      { q: `What information should I send?`, a: `Send the VIN, model, year, mileage, warning messages and requested work.` },
      { q: `Can you source genuine parts?`, a: `Parts options and availability are confirmed per job. We explain the selected option before ordering.` },
    ],
    related: [`/german-car-specialist-dip/`, `/japanese-car-service-dip/`, `/american-car-repair-dip/`, `/chinese-car-service-dip/`, `/services/`],
  }),

  '/about/': infoPage({
    title: `About Master Mechanics Garage LLC in DIP 2`,
    meta: `Learn where Master Mechanics Garage is, how our repair process works and what drivers can expect from our independent DIP 2 workshop.`,
    h1: `About Master Mechanics Garage LLC`,
    subtitle: `An independent car workshop based in Dubai Investment Park 2.`,
    intro: [
      `Master Mechanics Garage LLC serves Dubai drivers from our workshop in DIP 2. Our work covers maintenance, diagnosis and repair across mechanical, electrical, AC, cooling, steering, suspension, brake and body systems. The full list is on the ${lnk('/services/')} page.`,
      `We are an independent workshop, so the focus is on the car in front of us: what it is doing, what the tests show and what can sensibly wait. Drivers choosing by make can start with our ${lnk('/specializations/')}.`,
    ],
    sections: [
      { heading: `How we approach a repair`, paragraphs: [`We start with the complaint, inspect the related system and separate evidence from assumptions. An estimate is based on the vehicle and confirmed work. If dismantling changes the scope, the customer is contacted before more work is added. For recurring warning lights we begin with ${lnk('/check-engine-light-diagnostics/')}.`] },
      { heading: `What clear communication means`, paragraphs: [`Useful updates explain what was tested, what failed and what remains uncertain. A code is not presented as a complete diagnosis, and a maintenance recommendation is kept separate from the fault that brought the car in. Many visits begin with ${lnk('/maintenance-service/')}.`] },
      { heading: `Our DIP 2 workshop`, paragraphs: [`Dubai heat, dust and traffic shape many inspections, especially around batteries, cooling, AC, filters, brakes and fluids. Advice still depends on the exact car and its history. Drivers come to us from across the ${lnk('/areas-we-serve/')}.`] },
      { heading: `What happens when you book`, bullets: [`Send the make, model, year, mileage and symptoms on WhatsApp`, `Bring warning-light photos, invoices and any earlier diagnosis`, `The car is inspected and tested before parts are recommended`, `The confirmed work and estimate are explained before the repair starts`, `Completed work, checks performed and advice for next time are explained at handover`], paragraphs: [`Message ${WHATSAPP} or use the ${lnk('/booking/')} to start. For questions about opening a job or sending details, see the ${lnk('/contact/')}.`] },
    ],
    faq: [
      { q: `Is Master Mechanics Garage independent?`, a: `Yes, it is presented as an independent workshop, not a vehicle manufacturer dealership.` },
      { q: `Do you guarantee repairs?`, a: `Ask on WhatsApp ${WHATSAPP} about what is covered on your particular job before you approve the estimate, so the terms are clear for that repair.` },
      { q: `What happens during an inspection?`, a: `We listen to the symptom, inspect and test the related system, and explain what we find before recommending parts or extra work.` },
      { q: `How do I contact the workshop?`, a: `WhatsApp ${WHATSAPP}.` },
    ],
    related: [`/services/`, `/specializations/`, `/contact/`, `/areas-we-serve/`],
  }),

  '/contact/': infoPage({
    title: `Contact Master Mechanics Garage | DIP 2 Dubai`,
    meta: `Book a car service at Master Mechanics Garage in DIP 2 Dubai. Open ${HOURS}. WhatsApp ${WHATSAPP} with your car details and symptoms.`,
    h1: `Contact Master Mechanics Garage`,
    subtitle: `Send the car details before visiting so we can plan the right inspection.`,
    intro: [
      `For a booking, WhatsApp ${WHATSAPP}. Include the make, model, year, mileage, registration or VIN where relevant, and a short description of the service or fault. You can also use the ${lnk('/booking/')}.`,
      `The workshop is in Dubai Investment Park 2. Message us for the location pin and to confirm a suitable day and time before you travel.`,
    ],
    sections: [
      { heading: `Information that helps us prepare`, bullets: [`Photo of any dashboard warning`, `When the symptom happens`, `Recent repair or service details`, `Exact model, engine and VIN when available`, `Whether the car can be driven safely`], paragraphs: [`Do not continue driving if there is an oil-pressure warning, severe overheating, sudden brake problem or loss of steering control. Stop safely and ask for advice. If you are unsure which job you need, the ${lnk('/services/')} lists each one.`] },
      { heading: `Estimates and appointments`, paragraphs: [`A message can help us plan, but a firm repair scope usually requires inspection. Parts price and availability depend on the exact vehicle. We discuss added work before proceeding. Common answers are collected in the ${lnk('/faq/')}.`] },
      { heading: `Getting to the garage`, paragraphs: [`Ask on WhatsApp ${WHATSAPP} for the map pin and follow live navigation from your starting point. Drivers from nearby communities can check the ${lnk('/areas-we-serve/')}.`] },
      { heading: `Collection questions`, paragraphs: [`For collection or return of a vehicle, ${PICKUP_ASK.charAt(0).toLowerCase()}${PICKUP_ASK.slice(1)} Read more on the ${lnk('/pickup-and-drop-off-car-service/', 'pick-up and drop-off page')}.`] },
    ],
    faq: [
      { q: `What is your WhatsApp number?`, a: WHATSAPP },
      { q: `Can I visit on a particular day?`, a: `Message ${WHATSAPP} to confirm the day and time before you travel, so inspection time can be reserved.` },
      { q: `Can I arrive without booking?`, a: `You can ask, but an appointment is recommended so inspection time can be reserved.` },
      { q: `Can you diagnose the car from a photo?`, a: `A photo may help us prepare, but most faults require physical tests before a repair can be quoted.` },
      { q: `What payment methods do you accept?`, a: `Ask on WhatsApp ${WHATSAPP} which payment methods suit your job when you book.` },
    ],
    related: [`/`, `/services/`, `/areas-we-serve/`, `/pickup-and-drop-off-car-service/`],
  }),

  '/faq/': infoPage({
    title: `Car Service FAQ | Master Mechanics DIP 2`,
    meta: `Plain answers about booking, diagnosis, estimates, servicing and visiting Master Mechanics Garage LLC in DIP 2, Dubai.`,
    h1: `Car Service Questions Answered`,
    subtitle: `Practical information before you book a workshop visit.`,
    intro: [
      `These answers explain the normal booking and inspection process at Master Mechanics Garage LLC. A specific diagnosis, price or completion time cannot be promised from a general FAQ.`,
      `For your own car, message ${WHATSAPP} with the model, year, mileage and symptoms. We can tell you what information or checks are needed next, or you can use the ${lnk('/booking/')}.`,
    ],
    sections: [
      { heading: `Booking and arrival`, paragraphs: [`An appointment is recommended for diagnostics, body work, programming or jobs likely to need ordered parts. Bring previous reports and the wheel-lock key or security code when relevant. Contact details are on the ${lnk('/contact/')}.`] },
      { heading: `Diagnosis and approval`, paragraphs: [`A diagnostic scan reads information stored by the car; it does not automatically prove which part is faulty. We test the likely cause and discuss the estimate before repair, as described under ${lnk('/check-engine-light-diagnostics/')}. Additional findings are handled separately.`] },
      { heading: `Dubai maintenance questions`, paragraphs: [`Heat, dust and traffic can increase load on batteries, AC, cooling, brakes and filters. Service intervals and fluids still depend on the vehicle handbook, condition and use rather than one Dubai-wide number. See ${lnk('/maintenance-service/')} for what a service visit covers.`] },
      { heading: `Collection, payment and warranty questions`, paragraphs: [`Collection, payment methods and any cover on a repair differ from job to job. Ask on WhatsApp ${WHATSAPP} before you book, and see ${lnk('/pickup-and-drop-off-car-service/', 'pick-up and drop-off')} or the ${lnk('/pre-purchase-car-inspection/')} page if you are buying a used car.`] },
    ],
    faq: [
      { q: `How often should I service my car?`, a: `Follow the time and mileage schedule for the exact model. Severe use and actual condition may justify earlier inspection, but do not rely on a universal interval.` },
      { q: `Can you clear a warning light?`, a: `A light should be diagnosed and the fault repaired. Clearing it alone can hide useful evidence and it may return.` },
      { q: `Will you call before extra work?`, a: `The intended process is to explain and obtain approval before extending the agreed scope.` },
      { q: `Do you provide fixed prices?`, a: `Prices vary by model, condition, parts and access. An inspection-based estimate is more reliable than a generic online figure. Message ${WHATSAPP} with your car details to get started.` },
      { q: `Can Dubai heat damage my battery?`, a: `High temperature accelerates battery ageing. A battery and charging-system test can distinguish a weak battery from an alternator or connection fault.` },
      { q: `Can you collect my car?`, a: `${PICKUP_ASK}` },
    ],
    related: [`/contact/`, `/maintenance-service/`, `/check-engine-light-diagnostics/`, `/pre-purchase-car-inspection/`],
  }),

  '/blog/': infoPage({
    title: `Car Care Blog | DIP Garage Tips`,
    meta: `Servicing checklists and brand guides for Dubai drivers from Master Mechanics Garage in DIP 2. Practical workshop advice.`,
    h1: `Car Care Blog from Our DIP 2 Workshop`,
    subtitle: `Practical notes on maintenance, diagnostics and brand-specific care for Dubai driving.`,
    intro: [
      `Articles here support the same process we use in the workshop: describe the symptom, inspect properly, then decide on the repair. Use them alongside the ${lnk('/services/')} list when you are unsure where to start.`,
      `For German, Japanese, American or Chinese cars, pair a guide with the right ${lnk('/specializations/', 'specialist hub')}, or book directly through the ${lnk('/booking/')}.`,
    ],
    sections: [
      {
        heading: `Maintenance and diagnostics`,
        paragraphs: [
          `Many posts relate to interval service, warning lights and cooling. Start with ${lnk('/maintenance-service/')} or ${lnk('/check-engine-light-diagnostics/')} if the article matches a live problem on your car.`,
        ],
      },
      {
        heading: `When to contact the workshop`,
        paragraphs: [
          `If a guide leaves you with a specific fault on your vehicle, WhatsApp ${WHATSAPP} with the model, year, mileage and photos. We can confirm the next inspection step or point you to ${lnk('/ac-repair-service/', 'AC repair')} or ${lnk('/car-brake-service/', 'brake service')} when that is the clearer starting page.`,
        ],
      },
    ],
    faq: [
      { q: `Are blog tips a substitute for inspection?`, a: `No. They explain common patterns. Your car still needs a proper check before parts are replaced.` },
      { q: `Can I book from a blog article?`, a: `Yes. Use the booking page or WhatsApp ${WHATSAPP} and mention the article topic with your car details.` },
    ],
    related: [`/services/`, `/specializations/`, `/maintenance-service/`, `/booking/`],
  }),

  '/areas-we-serve/': infoPage({
    title: `Dubai Areas We Serve | DIP 2 Car Workshop`,
    meta: `Master Mechanics Garage serves DIP, Jebel Ali, Green Community, Dubai South, Arabian Ranches and other Dubai communities.`,
    h1: `Areas Served from Our DIP 2 Workshop`,
    subtitle: `Workshop service for drivers around south and west Dubai, with collection availability confirmed on WhatsApp.`,
    intro: [
      `Master Mechanics Garage LLC is based in Dubai Investment Park 2. Repairs are completed at the workshop, where the car can be lifted, scanned and tested. Drivers from nearby districts can book directly through the ${lnk('/booking/')}.`,
      `Distance and travel time change with the starting point and traffic, so use live navigation from where you are. WhatsApp ${WHATSAPP} for the location pin and appointment timing, and ask whether pick-up is available from your area, including timing and any charge. Start with ${lnk('/maintenance-service/')} for routine work.`,
    ],
    sections: [
      {
        heading: `Dubai Investment Park and DIP 2`,
        paragraphs: [
          `Our home area is Dubai Investment Park, serving residents, local workers and commuters. Maintenance, AC, batteries, brakes and fault diagnosis are common starting points; see ${lnk('/car-service-dubai-investment-park/')} for the local page.`,
          `Short industrial-area trips can leave an engine and battery working without a long recharge, while dust loads filters and heat exchangers. We inspect actual condition rather than assuming every DIP car needs the same work, including ${lnk('/car-battery-replacement/')} when a test shows it is needed.`,
        ],
      },
      {
        heading: `Jebel Ali`,
        paragraphs: [
          `Jebel Ali drivers can travel to the DIP 2 workshop from residential, industrial, free-zone and port-side areas. Routes differ considerably, so share your starting location or use live navigation. The ${lnk('/car-service-jebel-ali/')} page has more detail.`,
          `Vehicles used around logistics sites may spend time idling, carrying loads or parking in dusty areas. Tyres, brakes, cooling, AC and filters deserve a condition check, especially before a longer journey; ${lnk('/wheel-alignment-and-tire-balancing/')} is a common request.`,
        ],
      },
      {
        heading: `Green Community`,
        paragraphs: [
          `Green Community sits within the wider DIP area, making our workshop a practical option for planned servicing and repair. Residents can book family cars and supported SUVs for oil service, AC concerns, warning lights, brakes, suspension and pre-purchase checks. See ${lnk('/car-service-green-community/')}.`,
          `For a short local journey, do not drive a car with severe overheating, an oil-pressure warning, sudden brake trouble or lost steering assistance. Stop safely and ask whether recovery is the better option. Cooling faults are covered under ${lnk('/car-overheating-repair/')}.`,
        ],
      },
      {
        heading: `Dubai South`,
        paragraphs: [
          `We accept bookings from Dubai South residents and commuters. Motorway sections can make wheel imbalance, steering vibration or cooling weaknesses more obvious, while traffic near busier junctions adds AC and thermal load. The ${lnk('/car-service-dubai-south/')} page covers this area.`,
          `Send the exact model and symptom before setting out. If a repair needs uncommon parts, software access or a longer diagnostic slot, we can confirm the next step before the car arrives. For cabin cooling, see ${lnk('/ac-repair-service/')}.`,
        ],
      },
      {
        heading: `Arabian Ranches`,
        paragraphs: [
          `Arabian Ranches drivers can arrange maintenance and repairs at the DIP 2 workshop. School runs and local errands create stop-start use; connecting roads add faster driving where tyres, wheel balance and stable braking matter. See ${lnk('/car-service-arabian-ranches/')}.`,
          `Travel time varies by the individual Ranches community and current traffic, so plan the route with live navigation. If coordinating drop-off is difficult, ask on WhatsApp ${WHATSAPP} whether collection is available from your community, and check ${lnk('/car-brake-service/')} for brake complaints.`,
        ],
      },
      {
        heading: `Other communities directed to this hub`,
        paragraphs: [
          `Older area URLs for the communities below redirect here so service information stays in one place. These are service-area enquiries, not claims that a separate branch exists in each district.`,
        ],
        bullets: [
          `Dubai Marina — book workshop service in DIP 2 and allow for peak traffic when planning drop-off.`,
          `Jumeirah Village Circle (JVC) — send your location and car details to confirm an appointment or collection enquiry.`,
          `Al Barsha — use live navigation to DIP 2 and allow for traffic.`,
          `Mudon — suitable for planned maintenance and repair bookings, subject to workshop availability.`,
          `Dubai Sports City — ask about service, brake, tyre, alignment, AC and diagnostic bookings.`,
          `Al Furjan — contact the DIP 2 workshop with the exact vehicle and requested job.`,
          `Remraam — book ahead and arrange safe transport if the car has an overheating or braking fault.`,
          `Dubai Industrial City (DIC) — industrial and fleet-use enquiries are welcome; ask on WhatsApp about arrangements for several vehicles.`,
        ],
      },
      {
        heading: `What to send before you travel`,
        paragraphs: [
          `Message the make, exact model, year, mileage, registration or VIN where relevant, requested service and any warning-light photo. Tell us if the car cannot be safely driven. This helps reserve the right inspection time and avoids promising parts that have not been checked.`,
          `Repair prices and completion times depend on inspection, parts and workshop load. For collection details see ${lnk('/pickup-and-drop-off-car-service/', 'pick-up and drop-off')}, or browse the ${lnk('/services/')}.`,
        ],
      },
    ],
    faq: [
      { q: `Do you have branches in every listed area?`, a: `No. The listed areas are served from the Master Mechanics workshop in DIP 2; this page does not claim separate branches.` },
      { q: `Can you pick up my car?`, a: `${PICKUP_ASK} Share a map pin and symptoms on WhatsApp.` },
      { q: `How far is the workshop from my community?`, a: `The route depends on your exact starting point and traffic. Message ${WHATSAPP} for the location pin and use live navigation from where you are.` },
      { q: `Can I drive an overheating car to DIP?`, a: `Do not continue with an overheating engine. Stop safely and ask about recovery; driving can turn a cooling fault into major engine damage.` },
      { q: `Do I need to book before coming?`, a: `Booking is recommended, especially for diagnosis, programming, body work or jobs that may need parts ordered.` },
    ],
    related: [`/car-service-dubai-investment-park/`, `/car-service-jebel-ali/`, `/car-service-green-community/`, `/car-service-dubai-south/`, `/car-service-arabian-ranches/`],
  }),
};

const serviceSpecs = [
  {
    path: `/maintenance-service/`, short: `car maintenance`,
    title: `Car Maintenance Service in DIP 2 Dubai`,
    meta: `Scheduled car maintenance in DIP 2 with oil, filters, fluids and condition checks based on your vehicle and driving.`,
    h1: `Car Maintenance Service in DIP 2`,
    subtitle: `Keep the service record clear and deal with wear before it becomes a breakdown.`,
    intro: `Regular maintenance is about doing the correct work at the correct time, not replacing every item at each visit.`,
    problem: `Book when the service reminder is due, the car has reached its time or mileage interval, or its recent history is uncertain.`,
    check: `We review the available history, inspect fluid levels and condition, scan relevant systems when needed, and check safety items.`,
    work: `The visit is built around the manufacturer's schedule for the exact model and the wear we can see.`,
    dubai: `Maintenance in Dubai deserves attention to AC output, engine cooling, battery health, filters and rubber parts.`,
    after: `Service reminders are reset only when the supported procedure and completed work justify it.`,
    signs: [`Service reminder or interval due`, `Unknown or incomplete service history`, `Fluid leak, new noise or change in fuel use`, `Long period of storage`, `Upcoming long-distance drive`],
    jobs: [`Correct-specification engine oil and filter`, `Air and cabin filters when due or restricted`, `Fluid, brake, tyre and lighting checks`, `Belts, hoses and visible leak inspection`, `Service record and next-due guidance`],
    faq: [
      { q: `How often should my car be serviced?`, a: `Use the schedule for the exact model, measured by both time and mileage. Driving pattern and condition can justify inspection sooner, but there is no honest single interval for every car.` },
      { q: `What is included in a maintenance service?`, a: `It depends on the scheduled interval. We confirm required oil, filters, plugs, fluids and inspections from the vehicle information, then quote wear repairs separately.` },
    ],
    related: [`/oil-change-service/`, `/car-brake-service/`, `/car-battery-replacement/`, `/check-engine-light-diagnostics/`],
  },
  {
    path: `/engine-repair-service/`, short: `engine repair`,
    title: `Engine Repair and Diagnosis in DIP 2 Dubai`,
    meta: `Engine fault diagnosis and repair in DIP 2 for noises, leaks, misfires, low power, smoke and overheating.`,
    h1: `Car Engine Repair in DIP 2`,
    subtitle: `Test the cause before deciding whether the engine needs a small repair or major work.`,
    intro: `Engine symptoms range from a loose hose or failed sensor to internal mechanical wear, so the first estimate should never be based on guesswork.`,
    problem: `Book promptly for knocking, repeated misfires, smoke, oil or coolant loss, low power, rough running or an engine warning.`,
    check: `Depending on the symptom, testing may include a scan, live data, compression or leak checks, fluid inspection, oil-pressure measurement and cooling-system tests.`,
    work: `Repairs may involve seals, sensors, ignition, air or fuel delivery, cylinder-head work or internal components only after the fault is established.`,
    dubai: `High temperature makes clean oil and a healthy cooling system especially important, while dust can restrict filters and radiators.`,
    after: `We run the engine through relevant temperatures, check fluid levels and look for leaks or returning faults.`,
    signs: [`Knock, tap, rattle or unusual vibration`, `Blue, white or black exhaust smoke`, `Misfire, stalling or hard starting`, `Oil or coolant loss`, `Low power or repeated warning light`],
    jobs: [`Mechanical and electronic diagnosis`, `Leak, pressure and compression testing where relevant`, `Gasket, seal, sensor and ignition repairs`, `Fuel and air-system checks`, `Internal repair only when evidence supports it`],
    faq: [
      { q: `Does a check-engine light mean the engine needs rebuilding?`, a: `No. Many lights relate to sensors, ignition, air leaks or emissions systems. A scan and confirmation tests are needed before judging internal condition.` },
      { q: `Should I drive with an engine knock or oil-pressure warning?`, a: `No. Stop safely and switch off. Continuing can cause severe damage; ask how to move the car without running it.` },
    ],
    related: [`/check-engine-light-diagnostics/`, `/car-overheating-repair/`, `/timing-belt-replacement/`, `/maintenance-service/`],
  },
  {
    path: `/ac-repair-service/`, short: `car AC repair`,
    title: `Car AC Repair in DIP 2 Dubai`,
    meta: `Car AC diagnosis and repair in DIP 2 for warm air, weak airflow, leaks, compressor noise and electrical faults.`,
    h1: `Car AC Repair and Leak Diagnosis`,
    subtitle: `Find out why the cabin is not cooling before adding refrigerant or replacing a compressor.`,
    intro: `A weak car AC in Dubai can come from low refrigerant, poor condenser airflow, a blocked filter, a control fault or a failing mechanical part.`,
    problem: `Book when the air stays warm, cooling fades in traffic, airflow is weak, a smell appears or the compressor makes a new noise.`,
    check: `We compare vent temperature and pressure, inspect for leaks, verify fan operation and test the electrical controls relevant to the symptom.`,
    work: `A correct AC repair restores the sealed system and airflow rather than repeatedly topping up refrigerant that is escaping.`,
    dubai: `In summer, high outside temperature and slow traffic put the condenser and cooling fans under heavy load; dust can reduce airflow through the fins.`,
    after: `We verify vent performance at suitable operating conditions and recheck disturbed joints for leakage.`,
    signs: [`Warm or only slightly cool air`, `Cooling that improves only at speed`, `Weak airflow from the vents`, `Clicking, grinding or cycling noise`, `Damp smell or water where it should not be`],
    jobs: [`Pressure and temperature checks`, `Leak detection and joint inspection`, `Condenser, compressor, valve and fan diagnosis`, `Cabin filter and blower checks`, `Refrigerant service to the vehicle specification`],
    faq: [
      { q: `Does my AC just need a gas refill?`, a: `Not necessarily. A sealed system should retain refrigerant. If charge is low, the leak or reason for loss should be investigated before a refill is treated as the repair.` },
      { q: `Why is the AC cold while driving but warm in traffic?`, a: `Poor condenser airflow, fan faults, pressure problems or engine-cooling issues can cause that pattern. Pressure and fan tests help separate them.` },
    ],
    related: [`/car-electrical-repair/`, `/car-overheating-repair/`, `/maintenance-service/`, `/chinese-car-service-dip/`],
  },
  {
    path: `/car-electrical-repair/`, short: `car electrical repair`,
    title: `Car Electrical Repair in DIP 2 Dubai`,
    meta: `Electrical fault diagnosis in DIP 2 for batteries, charging, starting, wiring, lights, sensors and control modules.`,
    h1: `Car Electrical Diagnosis and Repair`,
    subtitle: `Measure the circuit, confirm the fault and avoid replacing electrical parts by trial and error.`,
    intro: `Modern vehicles depend on stable voltage, sound wiring and communication between control modules; one weak supply can create several warnings.`,
    problem: `Book for intermittent starting, battery drain, flickering lights, failed accessories, burning smells, blown fuses or multiple warning messages.`,
    check: `We test battery condition and charging voltage first when relevant, then trace power, ground, wiring, signals and module communication.`,
    work: `The repair may be a terminal clean, wire repair, sensor, alternator, starter, switch or module procedure depending on measured evidence.`,
    dubai: `Heat shortens battery life and hardens insulation, while dust and moisture at connectors can add resistance or intermittent contact.`,
    after: `Voltage, starting and the affected function are retested, and related fault records are checked after the repair.`,
    signs: [`Slow crank, click or no start`, `Battery repeatedly going flat`, `Lights or accessories working intermittently`, `Fuse that blows again`, `Several unrelated warnings appearing together`],
    jobs: [`Battery and charging-system test`, `Starter-current and voltage-drop checks`, `Wiring, fuse, relay and ground repair`, `Sensor and actuator testing`, `Module communication checks for supported systems`],
    faq: [
      { q: `Can a weak battery cause warning lights?`, a: `Yes. Low or unstable voltage can upset control modules, but the battery, alternator, connections and stored faults should be tested before blaming the battery alone.` },
      { q: `Why does my replacement fuse keep blowing?`, a: `A repeated blown fuse suggests excess current or a short circuit. Fitting a larger fuse is unsafe; the protected circuit needs tracing.` },
    ],
    related: [`/car-battery-replacement/`, `/check-engine-light-diagnostics/`, `/ecu-programming-service/`, `/car-key-programming/`],
  },
  {
    path: `/car-brake-service/`, short: `brake service`,
    title: `Car Brake Service in DIP 2 Dubai`,
    meta: `Brake inspection and repair in DIP 2 for worn pads, discs, fluid, calipers, vibration, noise and warning lights.`,
    h1: `Car Brake Inspection and Repair`,
    subtitle: `Braking faults need measurement and a safety check, not a guess from the noise alone.`,
    intro: `Pads and discs are visible wear items, but a soft pedal, pull or vibration may also involve fluid, calipers, hoses, tyres or suspension.`,
    problem: `Book immediately for grinding, a changing pedal, longer stopping distance, pulling, brake vibration, fluid loss or a brake warning.`,
    check: `We inspect pad thickness and wear pattern, measure discs where required, check caliper movement, hoses, fluid condition and visible leaks.`,
    work: `Only worn or faulty components should be replaced, followed by correct bedding, bleeding or adjustment for the system.`,
    dubai: `Stop-start traffic creates repeated brake heat, while long parked periods can leave corrosion or sticking parts even when mileage is low.`,
    after: `Pedal feel, leaks, warning lamps and controlled braking performance are checked before handover.`,
    signs: [`Squeal, scrape or grinding under braking`, `Soft, sinking or unusually hard pedal`, `Steering vibration when slowing`, `Car pulling to one side`, `Brake or ABS warning`],
    jobs: [`Pad, disc and caliper inspection`, `Disc measurement and run-out checks where needed`, `Fluid moisture/condition assessment`, `Hose, pipe and leak inspection`, `ABS diagnosis when a warning is present`],
    faq: [
      { q: `Do brake discs always need changing with pads?`, a: `No. They need inspection and measurement. Replace them when below limit, damaged, badly scored or causing a confirmed vibration problem.` },
      { q: `Can I drive if the brakes are grinding?`, a: `Grinding can mean friction material is gone and stopping performance may be affected. Avoid driving and arrange a safe inspection.` },
    ],
    related: [`/suspension-and-steering-repair/`, `/wheel-alignment-and-tire-balancing/`, `/maintenance-service/`, `/rta-vehicle-inspection-service/`],
  },
  {
    path: `/suspension-and-steering-repair/`, short: `suspension and steering repair`,
    title: `Suspension and Steering Repair in DIP 2`,
    meta: `Suspension and steering diagnosis in DIP 2 for knocks, loose handling, worn shocks, bushes, joints and steering faults.`,
    h1: `Suspension and Steering Repair`,
    subtitle: `Restore stable handling and correct the worn part before aligning the wheels.`,
    intro: `A knock over a bump or wandering steering can come from several joints, bushes, mounts or dampers, and tyre wear can add similar symptoms.`,
    problem: `Book for clunks, looseness, bouncing, heavy steering, fluid leaks, uneven ride height, pulling or abnormal tyre wear.`,
    check: `The car is inspected loaded and raised as appropriate, with attention to joints, bushes, arms, dampers, springs, mounts and steering play.`,
    work: `Worn components are replaced in sensible pairs where the design and condition call for it, then geometry is checked.`,
    dubai: `Heat ages rubber bushes and boots, while speed humps, kerbs and rough access roads can expose play or bend alignment parts.`,
    after: `Fasteners, ride height, steering position and alignment are checked, followed by a road test for the original noise or handling complaint.`,
    signs: [`Clunk over bumps or while steering`, `Car bouncing or diving`, `Loose, heavy or notchy steering`, `Uneven ride height`, `Inside or outside tyre-edge wear`],
    jobs: [`Bush, joint and control-arm inspection`, `Shock, strut, spring and mount checks`, `Steering rack, pump or electric-assist diagnosis`, `Boot and leak inspection`, `Alignment after relevant repairs`],
    faq: [
      { q: `Do I need wheel alignment after suspension work?`, a: `Often yes, particularly after arms, joints, struts or steering parts are disturbed. Geometry should be measured rather than assumed.` },
      { q: `Can worn suspension damage tyres?`, a: `Yes. Play, weak damping or incorrect geometry can cause uneven or cupped wear, though tyre pressure and wheel balance should also be checked.` },
    ],
    related: [`/wheel-alignment-and-tire-balancing/`, `/car-brake-service/`, `/car-service-jebel-ali/`, `/american-car-repair-dip/`],
  },
  {
    path: `/wheel-alignment-and-tire-balancing/`, short: `wheel alignment and balancing`,
    title: `Wheel Alignment and Balancing in DIP 2`,
    meta: `Wheel alignment and tyre balancing in DIP 2 for pulling, off-centre steering, vibration and uneven tyre wear.`,
    h1: `Wheel Alignment and Tyre Balancing`,
    subtitle: `Measure the geometry and wheel balance after checking the tyres and suspension.`,
    intro: `Alignment controls the direction and angle of the wheels; balancing corrects uneven rotating mass. They solve different symptoms and sometimes both are needed.`,
    problem: `Book when the car pulls, the steering wheel sits off-centre, tyres wear unevenly or a speed-related vibration is felt.`,
    check: `We inspect tyre pressure and condition, wheel damage and suspension play before relying on alignment or balance readings.`,
    work: `Wheels are balanced with suitable weights, and adjustable geometry is set to available vehicle specifications where components allow.`,
    dubai: `Heat makes correct tyre pressure important, and kerbs, potholes or repeated speed humps can disturb geometry or damage a rim.`,
    after: `Readings and steering position are checked, wheel fixings are secured correctly, and a road test confirms the original complaint where practical.`,
    signs: [`Steering wheel not centred`, `Vehicle pulling on a level road`, `Vibration that rises with road speed`, `Feathered or one-sided tyre wear`, `Recent tyre, steering or suspension work`],
    jobs: [`Tyre pressure and wear inspection`, `Wheel and rim condition check`, `Dynamic wheel balancing`, `Alignment measurement and adjustment`, `Suspension-play check before adjustment`],
    faq: [
      { q: `Is wheel balancing the same as alignment?`, a: `No. Balancing addresses rotating weight and vibration; alignment sets wheel angles and affects tracking and wear.` },
      { q: `Why can a car still pull after alignment?`, a: `Tyres, road camber, brake drag, ride height or a bent or worn component can cause pull. The readings and those conditions need review.` },
    ],
    related: [`/suspension-and-steering-repair/`, `/car-brake-service/`, `/maintenance-service/`, `/pre-purchase-car-inspection/`],
  },
  {
    path: `/car-denting-painting-service/`, short: `denting and painting`,
    title: `Car Denting and Painting in DIP 2 Dubai`,
    meta: `Car dent and paint assessment in DIP 2 for scratches, creases, bumper damage, panel repair and colour matching.`,
    h1: `Car Denting and Painting Service`,
    subtitle: `Assess the metal, previous finish and colour before deciding the repair method.`,
    intro: `A shallow dent with intact paint may need a different approach from a sharp crease, cracked finish, rust or stretched panel.`,
    problem: `Book an assessment for dents, scrapes, peeling clear coat, mismatched repairs, bumper damage or exposed metal.`,
    check: `We inspect panel shape, paint condition, corrosion, access behind the damage and adjacent colour before defining the body and paint scope.`,
    work: `The job may use dent correction, filling, preparation, primer, colour application and clear coat depending on the damage.`,
    dubai: `Strong sun, heat and airborne dust make preparation and controlled curing important; exposed chips should not be left to collect moisture and dirt.`,
    after: `Panel fit, surface shape, finish and colour transition are inspected under suitable light before collection.`,
    signs: [`Dent with cracked or lifted paint`, `Deep scratch showing primer or metal`, `Rust bubble or previous filler cracking`, `Bumper split or loose mounting`, `Visible mismatch from an earlier repair`],
    jobs: [`Damage and previous-repair assessment`, `Panel straightening and preparation`, `Rust removal within the agreed scope`, `Colour matching and refinishing`, `Final polish and panel-fit check`],
    faq: [
      { q: `Can a dent be repaired without painting?`, a: `Sometimes, if access, dent shape and paint condition suit paintless repair. An in-person inspection is needed before promising that method.` },
      { q: `Can you match the existing colour exactly?`, a: `Colour is matched to the vehicle and existing finish, but age and previous paint can affect blending. The repair plan should account for adjacent panels and actual condition.` },
    ],
    related: [`/car-detailing-ceramic-coating/`, `/pre-purchase-car-inspection/`, `/services/`, `/contact/`],
  },
  {
    path: `/car-detailing-ceramic-coating/`, short: `detailing and ceramic coating`,
    title: `Car Detailing and Ceramic Coating in DIP 2`,
    meta: `Interior detailing, paint decontamination, correction and ceramic coating assessment at our DIP 2 workshop.`,
    h1: `Car Detailing and Ceramic Coating`,
    subtitle: `Prepare the paint properly before applying protection; coating does not hide damage.`,
    intro: `Detailing improves cleanliness and finish, while paint correction reduces certain visible defects and a coating adds a sacrificial protective layer.`,
    problem: `Book for embedded dirt, stains, dull paint, swirl marks, water spotting or when clean paint needs easier ongoing care.`,
    check: `We inspect paint depth and condition where relevant, identify previous repair, check trim and agree realistic results before polishing.`,
    work: `The scope can include deep cleaning, decontamination, machine correction and coating after the surface is properly prepared.`,
    dubai: `Dust, strong UV exposure and mineral-rich water spots are common concerns; safe washing and prompt removal of contamination remain necessary after coating.`,
    after: `The finish is checked for residue and coating coverage, then care instructions and initial curing precautions are explained.`,
    signs: [`Paint feels rough after washing`, `Swirls visible in direct light`, `Stains or odour inside the cabin`, `Water spots or oxidised finish`, `Newly repaired paint needing an agreed care plan`],
    jobs: [`Exterior wash and surface decontamination`, `Interior fabric, leather and trim cleaning as agreed`, `Test area before paint correction`, `Machine polishing to the selected level`, `Coating application after preparation`],
    faq: [
      { q: `Will ceramic coating stop scratches and stone chips?`, a: `No. It can help with cleaning and minor environmental contamination, but it is not armour and does not prevent impact damage or careless washing marks.` },
      { q: `Does every car need paint correction first?`, a: `Not every car needs the same level, but the surface must be clean and suitable. Existing swirls remain visible under a coating if they are not corrected.` },
    ],
    related: [`/car-denting-painting-service/`, `/maintenance-service/`, `/pre-purchase-car-inspection/`, `/contact/`],
  },
  {
    path: `/car-overheating-repair/`, short: `overheating repair`,
    title: `Car Overheating Repair in DIP 2 Dubai`,
    meta: `Overheating diagnosis in DIP 2 for coolant leaks, fan faults, radiator restriction, water pumps and thermostats.`,
    h1: `Car Overheating Diagnosis and Repair`,
    subtitle: `Stop the engine before heat turns a cooling fault into internal engine damage.`,
    intro: `An overheating gauge is a warning to stop safely, not a reason to drive faster for airflow or keep topping up unknown coolant.`,
    problem: `Arrange inspection if temperature rises, coolant drops, the fan behaves unusually, steam appears or cabin heat changes unexpectedly.`,
    check: `We inspect cold fluid condition, pressure-test for leaks, verify fan control and circulation, and assess signs of internal engine leakage when needed.`,
    work: `The confirmed repair may involve a hose, cap, radiator, pump, thermostat, fan circuit or internal sealing issue.`,
    dubai: `High outside temperature and AC use leave less margin in a weak cooling system, especially in slow traffic.`,
    after: `The system is filled and bled using the correct procedure, then temperature, fan operation and leakage are rechecked.`,
    signs: [`Temperature gauge above normal`, `Coolant warning or repeated top-ups`, `Steam or sweet smell`, `Coolant stain under the car`, `Overheating mainly in traffic or under load`],
    jobs: [`Cooling-system pressure test`, `Fan, relay and control diagnosis`, `Radiator flow and external-airflow inspection`, `Pump and thermostat assessment`, `Checks for combustion leakage when indicated`],
    faq: [
      { q: `Can I drive a short distance while the engine is overheating?`, a: `It is not worth the risk. Stop safely, switch off and seek advice. Continuing can distort or damage internal engine parts.` },
      { q: `Can I pour water into a hot engine?`, a: `Do not open a pressurised hot cooling system. Escaping steam and coolant can cause serious burns, and sudden temperature change may cause damage.` },
    ],
    related: [`/car-radiator-repair/`, `/water-pump-replacement/`, `/thermostat-replacement/`, `/coolant-flush-service/`],
  },
  {
    path: `/car-radiator-repair/`, short: `radiator repair`,
    title: `Car Radiator Repair in DIP 2 Dubai`,
    meta: `Radiator leak and cooling diagnosis in DIP 2 with pressure testing, airflow checks, repair or replacement assessment.`,
    h1: `Car Radiator Repair and Leak Testing`,
    subtitle: `Confirm whether the radiator, a connection or another cooling part is causing the loss.`,
    intro: `A coolant stain near the radiator does not always mean the radiator core has failed; caps, tanks, hoses and nearby connections can leak into the same area.`,
    problem: `Book for visible coolant, repeated level loss, a damaged core, overheating or poor cooling after a front-end impact.`,
    check: `We inspect the core and tanks, pressure-test the system cold, check cap sealing and look at airflow through the condenser and radiator stack.`,
    work: `Depending on material, damage and reliability, the sensible option may be a connection repair or radiator replacement rather than a temporary patch.`,
    dubai: `Dust and debris can reduce external airflow, while summer heat quickly exposes restricted flow or a small pressure leak.`,
    after: `Correct coolant is added, trapped air is removed and operating temperature and leaks are checked through a heat cycle.`,
    signs: [`Coolant at the front of the car`, `White or coloured crust on the radiator`, `Bent or blocked fins`, `Temperature rising in traffic`, `Repeated coolant warning`],
    jobs: [`Pressure and cap testing`, `Core, tank, hose and joint inspection`, `Condenser/radiator airflow cleaning assessment`, `Radiator replacement when confirmed`, `Refill and bleed to the model procedure`],
    faq: [
      { q: `Can a leaking radiator be repaired?`, a: `Some faults may be repairable, but material, location and condition matter. We compare a sound repair with replacement rather than promising a patch.` },
      { q: `Why does my car overheat only in traffic?`, a: `Fan operation and restricted airflow are common possibilities, but pump, thermostat and internal faults must also be considered.` },
    ],
    related: [`/car-overheating-repair/`, `/coolant-flush-service/`, `/water-pump-replacement/`, `/ac-repair-service/`],
  },
  {
    path: `/water-pump-replacement/`, short: `water pump replacement`,
    title: `Water Pump Replacement in DIP 2 Dubai`,
    meta: `Water pump diagnosis and replacement in DIP 2 for coolant leaks, bearing noise, poor circulation and overheating.`,
    h1: `Car Water Pump Replacement`,
    subtitle: `Confirm leakage or circulation failure and check related belts before replacing the pump.`,
    intro: `A water pump moves coolant through the engine and radiator, but overheating alone does not prove that the pump has failed.`,
    problem: `Book for coolant near the pump, bearing noise, pulley play, poor circulation or a pump-related fault confirmed during timing work.`,
    check: `Access varies by engine, so we inspect visible leakage, bearing condition, drive arrangement and cooling behaviour before defining the job.`,
    work: `Replacement can require drive-belt or timing-system access, new seals, correct tightening and a careful refill and bleed.`,
    dubai: `A marginal pump or seal may fail faster under sustained summer temperature, but the whole cooling circuit still needs checking.`,
    after: `We verify belt tracking where relevant, stable temperature, heater operation, fluid level and absence of leakage.`,
    signs: [`Coolant trail from pump area`, `Whine or grinding near the belt drive`, `Pulley movement`, `Overheating with circulation concerns`, `Leak found during timing inspection`],
    jobs: [`Leak-source confirmation`, `Pump and bearing inspection`, `Related belt, tensioner and pulley check`, `Pump and seal replacement when required`, `Cooling-system refill, bleed and test`],
    faq: [
      { q: `Should the water pump be changed with the timing belt?`, a: `On engines where the belt drives the pump or access overlaps, it may be sensible, but the manufacturer's procedure and component condition determine the recommendation.` },
      { q: `Can a water pump fail without leaking?`, a: `Yes. An impeller or bearing problem can reduce circulation or make noise without an obvious external leak. Testing must match the symptom.` },
    ],
    related: [`/timing-belt-replacement/`, `/car-overheating-repair/`, `/coolant-flush-service/`, `/car-radiator-repair/`],
  },
  {
    path: `/thermostat-replacement/`, short: `thermostat replacement`,
    title: `Car Thermostat Replacement in DIP 2`,
    meta: `Thermostat diagnosis and replacement in DIP 2 for overheating, slow warm-up, unstable temperature and thermostat faults.`,
    h1: `Car Thermostat Diagnosis and Replacement`,
    subtitle: `Check temperature behaviour and control faults before opening the cooling system.`,
    intro: `A thermostat regulates coolant flow as the engine warms. It can stick open, stick closed or fail electronically on designs with active control.`,
    problem: `Book for slow warm-up, temperature dropping at speed, rapid overheating, unstable gauge readings or a thermostat-related fault.`,
    check: `We compare temperature readings, hose behaviour and scan data where available, while excluding low coolant, sensor, fan and circulation faults.`,
    work: `Replacement involves correct housing seals, any required connected parts, specified coolant and removal of trapped air.`,
    dubai: `A stuck-closed thermostat can cause rapid overheating in high ambient temperature, while a stuck-open unit can affect efficiency and control logic.`,
    after: `Warm-up pattern, fan operation, cabin heat, leakage and stable running temperature are checked.`,
    signs: [`Engine takes unusually long to warm`, `Temperature climbs quickly`, `Gauge moves up and down`, `Thermostat performance fault code`, `Poor cabin heat with other cooling symptoms`],
    jobs: [`Scan-data and temperature comparison`, `Cooling-level and leak check`, `Thermostat and housing replacement when confirmed`, `Sensor/connector inspection where integrated`, `Correct refill and air bleeding`],
    faq: [
      { q: `Does a thermostat fault always cause overheating?`, a: `No. A thermostat stuck open can make an engine run too cool or warm slowly; stuck closed can cause overheating.` },
      { q: `Can you remove the thermostat permanently?`, a: `That is not a proper repair. The engine is designed to control temperature with the correct thermostat, and removal can create other running problems.` },
    ],
    related: [`/car-overheating-repair/`, `/coolant-flush-service/`, `/car-radiator-repair/`, `/water-pump-replacement/`],
  },
  {
    path: `/coolant-flush-service/`, short: `coolant flush`,
    title: `Coolant Flush Service in DIP 2 Dubai`,
    meta: `Cooling-system drain, flush and refill assessment in DIP 2 using the correct coolant specification and bleeding procedure.`,
    h1: `Car Coolant Flush and Refill`,
    subtitle: `Use the correct fluid and fix contamination or leaks before calling the system serviced.`,
    intro: `Coolant controls freezing, boiling and corrosion protection, and mixing incompatible types or filling with tap water can create deposits and poor protection.`,
    problem: `Book when coolant is due by the vehicle schedule, visibly contaminated, mixed with the wrong fluid or being renewed after a cooling repair.`,
    check: `We inspect level and condition cold, look for leaks and oil contamination, and confirm the specified coolant and bleeding method.`,
    work: `A service may be a controlled drain and refill or a more thorough flush when contamination justifies it; a leaking system must be repaired first.`,
    dubai: `The cooling system works hard in summer, but aggressive flushing is not a substitute for diagnosing overheating or a damaged component.`,
    after: `Concentration or specification, fluid level, heater operation, system pressure and trapped air are checked as appropriate.`,
    signs: [`Service interval due`, `Rusty, muddy or oily-looking coolant`, `Unknown mixture after repeated top-ups`, `Cooling repair recently completed`, `Deposits visible in reservoir or cap area`],
    jobs: [`Coolant condition and leak inspection`, `Fluid specification confirmation`, `Drain or flush based on condition`, `Correct refill and model-specific bleeding`, `Temperature and level recheck`],
    faq: [
      { q: `Can different coolant colours be mixed?`, a: `Colour alone does not prove compatibility. Use the specification for the vehicle and avoid mixing unknown fluids; the system may need draining if history is unclear.` },
      { q: `Will a coolant flush fix overheating?`, a: `Only if contamination or restriction is the confirmed cause. Leaks, fans, pumps, thermostats, radiators and internal engine faults need separate diagnosis.` },
    ],
    related: [`/car-overheating-repair/`, `/car-radiator-repair/`, `/water-pump-replacement/`, `/thermostat-replacement/`],
  },
  {
    path: `/check-engine-light-diagnostics/`, short: `check-engine diagnosis`,
    title: `Check Engine Light Diagnostics in DIP 2`,
    meta: `Check-engine light scanning and fault diagnosis in DIP 2 using codes, live data and confirmation tests before repair.`,
    h1: `Check Engine Light Diagnostics`,
    subtitle: `Read the code, understand the conditions and prove the cause before fitting a part.`,
    intro: `The check-engine light monitors many engine and emissions functions. A stored code points to a circuit or operating condition, not always to a failed component.`,
    problem: `Book for a steady or flashing light, rough running, high fuel use, low power, failed readiness checks or repeated limp mode.`,
    check: `We record codes and freeze-frame information, review live data and test the suspected air, fuel, ignition, sensor or wiring fault.`,
    work: `The repair follows evidence and may be mechanical, electrical or software-related; simply clearing the light is not a repair.`,
    dubai: `Heat can expose weak coils, batteries and connectors, while dust affects airflow and filters, but the code still needs vehicle-specific testing.`,
    after: `Codes are cleared only after relevant work, and monitors, live readings and road behaviour are rechecked where practical.`,
    signs: [`Steady check-engine light`, `Flashing light with misfire`, `Reduced-power or limp mode`, `Rough idle or hesitation`, `Light returning after being cleared elsewhere`],
    jobs: [`Full relevant module scan`, `Freeze-frame and live-data review`, `Circuit, sensor and actuator testing`, `Smoke, pressure or mechanical tests when indicated`, `Post-repair verification`],
    faq: [
      { q: `Can I drive with the check-engine light on?`, a: `A steady light with normal running may allow a careful trip for diagnosis. A flashing light, overheating, oil warning, strong misfire or major power loss means stop safely.` },
      { q: `Can you just erase the light before an inspection?`, a: `Erasing does not repair the fault and resets readiness information. The cause should be diagnosed and fixed, then the system allowed to verify operation.` },
    ],
    related: [`/engine-repair-service/`, `/car-electrical-repair/`, `/injector-cleaning-service/`, `/ecu-programming-service/`],
  },
  {
    path: `/pre-purchase-car-inspection/`, short: `pre-purchase inspection`,
    title: `Pre-Purchase Car Inspection in DIP 2`,
    meta: `Independent used-car inspection in DIP 2 covering mechanical condition, diagnostics, body clues and practical repair findings.`,
    h1: `Pre-Purchase Car Inspection`,
    subtitle: `Inspect the car before payment and judge the findings in the context of age, history and asking price.`,
    intro: `A used car can look clean while carrying warning codes, leaks, worn components or earlier body repair. An inspection reduces uncertainty but cannot predict every future failure.`,
    problem: `Book before paying a deposit that cannot be recovered, especially when history is limited, the car is imported or warning lights were recently cleared.`,
    check: `We inspect accessible mechanical and electrical systems, scan supported modules, look underneath, assess tyres and brakes, and note visible body-repair clues.`,
    work: `The result is a condition snapshot and list of observed concerns, not a valuation, legal title check or guarantee of future reliability.`,
    dubai: `Cooling, AC and battery performance matter in local heat, while dust, long storage and stop-start use can reveal condition not obvious from mileage.`,
    after: `We explain significant findings so the buyer can seek repair estimates, ask the seller questions or walk away based on their own decision.`,
    signs: [`Incomplete service records`, `Recently cleared warning or readiness data`, `Uneven paint or panel gaps`, `Fluid leak or unusual noise`, `Seller unwilling to allow an independent check`],
    jobs: [`Supported-system diagnostic scan`, `Engine, cooling and visible leak inspection`, `Gearbox, brake, suspension and tyre checks`, `AC and electrical function review`, `Visible body and previous-repair observations`],
    faq: [
      { q: `Does the inspection guarantee the car will not break down?`, a: `No. It records conditions observable during the appointment. Hidden, intermittent and future faults cannot be guaranteed away.` },
      { q: `Do you check accident history and finance?`, a: `We can note visible repair clues, but official accident, ownership, finance and legal-status checks must come from the relevant records and authorities.` },
    ],
    related: [`/check-engine-light-diagnostics/`, `/rta-vehicle-inspection-service/`, `/car-denting-painting-service/`, `/maintenance-service/`],
  },
  {
    path: `/pickup-and-drop-off-car-service/`, short: `pick-up and drop-off service`,
    title: `Car Pick-Up and Drop-Off Service in Dubai`,
    meta: `Ask Master Mechanics in DIP 2 about current vehicle collection and return availability for service and repair bookings.`,
    h1: `Car Service Pick-Up and Drop-Off`,
    subtitle: `Confirm the area, vehicle condition, timing and handover terms before collection.`,
    intro: `Collection can make a workshop visit easier, but coverage and suitability depend on the location, booking and whether the car is safe to drive.`,
    problem: `Ask about collection when work or family commitments make workshop drop-off difficult, or when transport planning is needed around a longer repair.`,
    check: `Before confirming, we need the exact location, car details, warning symptoms and whether it starts, steers and brakes normally.`,
    work: `Ask on WhatsApp ${WHATSAPP} to book a collection enquiry: send the map pin, car details and symptoms, and we will explain how the key handover, vehicle condition check and return will be arranged for your job.`,
    dubai: `Traffic can change collection and return timing, while a severely overheating or unsafe car may require recovery rather than a workshop driver.`,
    after: `At return we explain the completed work, go through the invoice and confirm the car's condition and keys with you. Ask on WhatsApp ${WHATSAPP} about payment arrangements for a returned vehicle.`,
    signs: [`You cannot reach the workshop in opening hours`, `The planned work may keep the car for longer`, `A household needs help coordinating transport`, `The vehicle is safe to drive but inconvenient to deliver`, `A recovery truck may be needed for an unsafe vehicle`],
    jobs: [`Coverage check from the exact address`, `Vehicle and symptom review before collection`, `Agreed key and condition handover`, `Workshop inspection and approval process`, `Return arrangement after completion`],
    faq: [
      { q: `Which areas are covered?`, a: `Ask on WhatsApp ${WHATSAPP} whether pick-up is available from your area, including timing and any charge. Send a map pin rather than relying only on a community name.` },
      { q: `Is pick-up and drop-off free?`, a: `Ask on WhatsApp ${WHATSAPP} about any charge, timing and distance limits for your location before you book the collection.` },
    ],
    related: [`/areas-we-serve/`, `/contact/`, `/maintenance-service/`, `/pre-purchase-car-inspection/`],
  },
  {
    path: `/oil-change-service/`, short: `oil change`,
    title: `Car Oil Change Service in DIP 2 Dubai`,
    meta: `Engine oil and filter change in DIP 2 using the specification and quantity required for your exact vehicle.`,
    h1: `Car Oil and Filter Change`,
    subtitle: `Correct oil specification, correct level and a check for leaks or abnormal contamination.`,
    intro: `Engine oil controls friction, temperature and contamination. The brand label matters less than using a product that meets the exact required specification.`,
    problem: `Book when the time or mileage interval is due, history is unknown, the service reminder appears or oil condition raises concern.`,
    check: `We confirm the engine and required oil, inspect the level and visible leaks, and look for signs that need diagnosis beyond a routine change.`,
    work: `The old oil and filter are replaced, the correct quantity is added and the level is verified by the vehicle's specified method.`,
    dubai: `Heat and short stop-start trips can be demanding, but the safe interval still depends on the engine, oil specification and manufacturer's schedule.`,
    after: `We check the filter and drain area for leaks, verify level after circulation and reset the service display only where appropriate.`,
    signs: [`Oil service reminder`, `Time or mileage interval reached`, `Unknown oil grade or service history`, `Low level or visible leak`, `Abnormal sludge, fuel smell or metal that needs investigation`],
    jobs: [`Vehicle and oil specification check`, `Oil and suitable filter replacement`, `Drain plug or housing seal inspection`, `Correct level verification`, `Basic visible fluid and leak observations`],
    faq: [
      { q: `Which engine oil should I use?`, a: `Use the viscosity and performance approvals specified for the exact engine. Send the VIN or model details rather than choosing only by climate or brand.` },
      { q: `Will thicker oil stop an engine leak or noise?`, a: `It may mask a symptom and can be the wrong specification. Diagnose the leak or noise rather than changing viscosity without evidence.` },
    ],
    related: [`/maintenance-service/`, `/engine-repair-service/`, `/check-engine-light-diagnostics/`, `/car-service-dubai-investment-park/`],
  },
  {
    path: `/car-battery-replacement/`, short: `battery replacement`,
    title: `Car Battery Replacement in DIP 2 Dubai`,
    meta: `Car battery testing and replacement in DIP 2 with charging, starting and registration checks where the vehicle requires them.`,
    h1: `Car Battery Test and Replacement`,
    subtitle: `Check the battery, alternator and connections before fitting the correct replacement.`,
    intro: `A slow start can come from the battery, charging system, starter, cable resistance or a drain while parked, so voltage alone does not tell the whole story.`,
    problem: `Book for slow cranking, repeated jump starts, a battery warning, swollen case, corroded terminals or electrical resets.`,
    check: `We assess battery state and load response, charging output, connection voltage drop and abnormal drain when the symptom requires it.`,
    work: `The replacement must match size, capacity, terminal layout and vehicle technology, with registration or adaptation where specified.`,
    dubai: `High under-bonnet and ambient temperature accelerates battery ageing, particularly when a car sits unused for long periods.`,
    after: `Starting and charging are retested, terminals secured and relevant battery-management faults or registration steps addressed.`,
    signs: [`Slow crank or repeated clicking`, `Frequent need for a jump start`, `Swollen or leaking battery case`, `Electrical settings resetting`, `Battery or charging warning`],
    jobs: [`Battery health and load assessment`, `Alternator and cable check`, `Correct replacement selection`, `Terminal cleaning and secure fitting`, `Battery registration for supported vehicles when required`],
    faq: [
      { q: `How long does a battery last in Dubai?`, a: `There is no guaranteed lifespan. Heat, vehicle load, storage and charging condition matter, so testing is more useful than replacing only by age.` },
      { q: `Do all new batteries need coding?`, a: `No. Some vehicles require registration or adaptation, while others do not. We check the procedure for the exact model.` },
    ],
    related: [`/car-electrical-repair/`, `/maintenance-service/`, `/car-key-programming/`, `/check-engine-light-diagnostics/`],
  },
  {
    path: `/car-gearbox-transmission-service/`, short: `gearbox and transmission service`,
    title: `Gearbox and Transmission Service in DIP 2`,
    meta: `Automatic and manual gearbox diagnosis in DIP 2 for slipping, delayed drive, harsh shifts, leaks and transmission warnings.`,
    h1: `Car Gearbox and Transmission Service`,
    subtitle: `Check fluid, controls and mechanical condition before deciding on service or repair.`,
    intro: `Shift problems may come from fluid condition or level, software, sensors, mounts, hydraulics, clutches or internal wear.`,
    problem: `Book for delayed engagement, slipping, flare, harsh shifts, shudder, leaks, unusual noise or a gearbox warning.`,
    check: `We scan supported transmission controls, inspect fluid and leakage where the design allows, and compare the symptom with operating data and a careful road test.`,
    work: `The outcome may be a fluid service, leak repair, adaptation procedure, external control repair or deeper mechanical assessment.`,
    dubai: `Heat and stop-start traffic add thermal load, but an incorrect fluid or service method can do more harm than following a considered procedure.`,
    after: `Fluid level at specified conditions, leaks, shift behaviour and relevant adaptations or fault records are checked.`,
    signs: [`Delay selecting drive or reverse`, `Engine speed rises without matching acceleration`, `Shudder or harsh gear change`, `Transmission fluid leak`, `Gearbox warning or limp mode`],
    jobs: [`Diagnostic scan and operating-data review`, `Leak and mount inspection`, `Fluid specification and condition check`, `Filter/fluid service where appropriate`, `Control, clutch or internal-repair assessment`],
    faq: [
      { q: `Should every gearbox have a power flush?`, a: `No. Design, condition, history and manufacturer procedure matter. Some need a drain and filter service; a machine flush is not automatically suitable.` },
      { q: `Can changing old fluid cause failure?`, a: `A worn gearbox may already be failing. Condition and symptoms should be assessed first, and the correct fluid and method used rather than making a blanket promise.` },
    ],
    related: [`/clutch-repair-service/`, `/check-engine-light-diagnostics/`, `/maintenance-service/`, `/german-car-specialist-dip/`],
  },
  {
    path: `/clutch-repair-service/`, short: `clutch repair`,
    title: `Clutch Repair Service in DIP 2 Dubai`,
    meta: `Manual clutch diagnosis in DIP 2 for slipping, judder, heavy pedals, poor gear selection, hydraulic leaks and release noise.`,
    h1: `Car Clutch Diagnosis and Repair`,
    subtitle: `Separate clutch wear from hydraulic, linkage, mount and gearbox faults.`,
    intro: `A slipping clutch is common wear, but difficulty selecting gears or a noisy pedal can also come from hydraulics, linkage, bearings or mounts.`,
    problem: `Book when engine speed rises without acceleration, the bite point changes, the pedal sticks, gear selection is difficult or a release noise appears.`,
    check: `We road-test when safe, inspect hydraulic operation and leaks, assess pedal and linkage, and listen for release or gearbox bearing noise.`,
    work: `Access often requires gearbox removal, so related seals, flywheel condition and release components are inspected before final parts approval.`,
    dubai: `Slow traffic and hill manoeuvres can add clutch heat, especially when the car is held on the bite point instead of using the brake.`,
    after: `Pedal operation, engagement, leakage and gear selection are checked on the lift and road as appropriate.`,
    signs: [`Engine revs rise but road speed does not`, `Burning smell after manoeuvring`, `Judder when moving away`, `Heavy, soft or sticking pedal`, `Noise when pressing or releasing the clutch`],
    jobs: [`Road and pedal assessment`, `Hydraulic master/slave and leak checks`, `Clutch, release bearing and pressure-plate inspection`, `Flywheel measurement or condition review`, `Gearbox seal and mount observations during access`],
    faq: [
      { q: `Does a high bite point always mean the clutch is worn out?`, a: `Not always. Adjustment, hydraulics and model design affect pedal feel. Slippage under load and inspection provide stronger evidence.` },
      { q: `Should the flywheel be replaced with the clutch?`, a: `Only after its type, surface, movement and limits are assessed. Some can be reused; others need replacement according to condition and procedure.` },
    ],
    related: [`/car-gearbox-transmission-service/`, `/engine-repair-service/`, `/maintenance-service/`, `/american-car-repair-dip/`],
  },
  {
    path: `/timing-belt-replacement/`, short: `timing belt replacement`,
    title: `Timing Belt Replacement in DIP 2 Dubai`,
    meta: `Timing belt interval checks and replacement in DIP 2 with tensioners, related pulleys and water pump assessment.`,
    h1: `Car Timing Belt Replacement`,
    subtitle: `Confirm the exact engine and interval, then replace the required drive components correctly.`,
    intro: `A timing belt keeps the crankshaft and camshaft synchronised. Failure on many engines can cause serious internal damage, but intervals vary by exact engine.`,
    problem: `Book when time or mileage is due, history is missing, contamination is visible or related engine work exposes a worn drive.`,
    check: `We identify the engine, verify available interval information and inspect accessible belt condition, leaks, tensioners and pulleys.`,
    work: `The scope may include the belt, tensioner, idlers, seals or water pump where procedure, access and condition justify them.`,
    dubai: `Heat and oil contamination can age rubber, but visual appearance alone cannot safely extend a specified replacement interval.`,
    after: `Timing alignment, belt tension, covers, fluid levels and engine operation are checked before handover.`,
    signs: [`Replacement interval reached`, `No reliable proof of previous replacement`, `Oil or coolant contamination near belt`, `Noise from tensioner or idler area`, `Belt exposed during related repair`],
    jobs: [`Exact engine and interval identification`, `Belt, tensioner and pulley replacement to scope`, `Water pump assessment where access overlaps`, `Seal and contamination source check`, `Timing verification before startup`],
    faq: [
      { q: `Can you tell if a timing belt is safe by looking at it?`, a: `Not reliably. Internal ageing may not be visible, so documented time and mileage intervals remain important.` },
      { q: `Is a timing chain maintenance-free?`, a: `Not always. Chains do not use the same routine belt interval, but oil condition, guides, tensioners and symptoms still matter.` },
    ],
    related: [`/water-pump-replacement/`, `/engine-repair-service/`, `/maintenance-service/`, `/car-overheating-repair/`],
  },
  {
    path: `/injector-cleaning-service/`, short: `injector cleaning`,
    title: `Fuel Injector Cleaning Service in DIP 2`,
    meta: `Fuel-injector diagnosis and cleaning assessment in DIP 2 for rough idle, misfire, poor response and uneven fuel delivery.`,
    h1: `Fuel Injector Testing and Cleaning`,
    subtitle: `Confirm fuel-delivery trouble before selling a cleaning service the engine may not need.`,
    intro: `Rough running can come from injectors, but ignition, compression, air leaks, pressure and sensors can create similar symptoms.`,
    problem: `Book for a confirmed injector imbalance, poor spray or flow, rough idle, fuel smell, misfire or performance loss after other causes are considered.`,
    check: `We review codes and fuel corrections, test pressure or injector contribution where supported, and inspect ignition and air leaks.`,
    work: `Cleaning may be on-car or off-car depending on injector type and evidence; damaged or electrically failed injectors may need replacement.`,
    dubai: `Heat soak and stop-start use can make marginal hot-start or idle faults more obvious, while dust mainly matters through proper air filtration.`,
    after: `Fuel trims, idle, leakage and misfire data are checked, with adaptation or coding performed only where the model requires it.`,
    signs: [`Cylinder-specific or random misfire`, `Rough idle after warm-up`, `Poor response with fuel-delivery evidence`, `Fuel smell or suspected injector leak`, `Uneven injector contribution test`],
    jobs: [`Scan and fuel-correction review`, `Ignition, compression and air-leak exclusion`, `Injector electrical or contribution test`, `Cleaning method selected by injector type`, `Seal replacement and leak check where removed`],
    faq: [
      { q: `Will injector cleaner in the fuel tank fix a misfire?`, a: `Not reliably. A misfire can damage the catalyst and may be ignition or mechanical. Diagnose it before adding products.` },
      { q: `Can every injector be cleaned?`, a: `No. Internal damage, electrical failure or some high-pressure faults require replacement or specialist testing rather than cleaning.` },
    ],
    related: [`/check-engine-light-diagnostics/`, `/engine-repair-service/`, `/maintenance-service/`, `/oil-change-service/`],
  },
  {
    path: `/ecu-programming-service/`, short: `ECU programming`,
    title: `ECU Programming Service in DIP 2 Dubai`,
    meta: `ECU coding and programming enquiries in DIP 2 for supported vehicles after confirmed module, software or replacement needs.`,
    h1: `ECU Programming and Coding`,
    subtitle: `Confirm the module, software access and exact model before connecting or replacing anything.`,
    intro: `Programming changes software or configuration in a control unit; it should not be used to hide a mechanical fault or bypass a warning.`,
    problem: `Ask about programming after a supported module replacement, documented software requirement, configuration change or repair procedure that calls for coding.`,
    check: `We identify the module and vehicle, stabilise battery voltage and confirm communication and available software access before starting.`,
    work: `Which modules and coding functions can be handled depends on the make, model and software access. Send the VIN and the module concerned to ${WHATSAPP} on WhatsApp and we will confirm whether the job is supported before booking.`,
    dubai: `Heat-related low battery voltage can interrupt programming, so battery and charging condition must be suitable before a write operation.`,
    after: `Relevant faults, configuration and module communication are checked, followed by required relearns or functional tests.`,
    signs: [`Replacement module awaiting setup`, `Documented software update or campaign direction`, `Configuration lost after repair`, `Module communication problem requiring diagnosis first`, `Adaptation or relearn specified by repair data`],
    jobs: [`VIN and module identification`, `Power-supply and communication checks`, `Backup where the supported process allows`, `Programming or coding only within confirmed capability`, `Post-programming scan and function test`],
    faq: [
      { q: `Can ECU programming add power safely?`, a: `Performance remapping changes operating limits and may affect reliability, emissions, insurance or warranty. Ask on WhatsApp ${WHATSAPP} about the exact model and goal before discussing any change to operating limits.` },
      { q: `Can you program any replacement ECU?`, a: `No promise can cover every model. Security access, immobiliser matching, software licensing and module condition vary, so support must be confirmed from the VIN and part.` },
    ],
    related: [`/car-electrical-repair/`, `/check-engine-light-diagnostics/`, `/car-key-programming/`, `/engine-repair-service/`],
  },
  {
    path: `/rta-vehicle-inspection-service/`, short: `RTA inspection preparation`,
    title: `RTA Vehicle Inspection Preparation in DIP 2`,
    meta: `Pre-inspection vehicle checks in DIP 2 for lights, tyres, brakes, steering, leaks and visible faults before an official RTA test.`,
    h1: `RTA Vehicle Inspection Preparation`,
    subtitle: `Fix visible safety and condition faults before attending an authorised testing centre.`,
    intro: `Master Mechanics prepares vehicles for inspection but is not presented here as the official RTA testing authority.`,
    problem: `Book before renewal when warning lights, worn tyres, weak brakes, fluid leaks, damaged lamps or other concerns may cause a failure.`,
    check: `We review accessible items commonly relevant to roadworthiness and scan or diagnose warning systems when requested.`,
    work: `Repairs are quoted separately and passing cannot be guaranteed because the official decision belongs to the authorised inspection centre.`,
    dubai: `Heat can expose tyres, battery and cooling weaknesses, while dusty lamps or damaged wipers should be corrected as basic visibility issues.`,
    after: `Completed repairs are rechecked, but the driver remains responsible for taking the vehicle to the correct official test and meeting current rules.`,
    signs: [`Registration test approaching`, `Warning lamp illuminated`, `Tyre damage or low tread`, `Brake, steering or suspension concern`, `Visible leak, smoke or damaged light`],
    jobs: [`Lights, wipers, horn and visible safety check`, `Tyre, brake and steering observations`, `Leak and underbody visual inspection`, `Warning-light diagnosis by agreement`, `Repair estimate for identified faults`],
    faq: [
      { q: `Do you carry out the official RTA test?`, a: `No official-test claim is made here. We inspect and repair the car before you attend an authorised RTA testing centre.` },
      { q: `Can you guarantee my car will pass?`, a: `No. We can correct observed faults, but the official centre applies current requirements and makes the final decision.` },
    ],
    related: [`/car-brake-service/`, `/wheel-alignment-and-tire-balancing/`, `/check-engine-light-diagnostics/`, `/maintenance-service/`],
  },
  {
    path: `/car-key-programming/`, short: `car key programming`,
    title: `Car Key Programming in DIP 2 Dubai`,
    meta: `Car key and remote programming enquiries in DIP 2 for supported vehicles, with ownership and model checks before booking.`,
    h1: `Car Key and Remote Programming`,
    subtitle: `Confirm the vehicle, key type, security access and proof of ownership first.`,
    intro: `Modern keys may combine a mechanical blade, remote functions, transponder and immobiliser authorisation; one failed function does not identify the cause.`,
    problem: `Ask for support when adding a spare key, replacing a supported lost key, repairing remote operation or matching parts after a confirmed security-system repair.`,
    check: `We verify proof of ownership, identify the vehicle and key system, test battery and communication, and confirm equipment access.`,
    work: `Support depends on the make, year, key type and immobiliser system. Ask on WhatsApp ${WHATSAPP} with the VIN and key details, including whether it is a spare key or all keys are lost, so we can confirm what is possible before booking.`,
    dubai: `Cabin heat can weaken remote batteries and electronics, but a no-start may also be the car battery, reader, antenna or immobiliser circuit.`,
    after: `Every supplied key function is tested, stored faults reviewed and old keys handled only according to the agreed security procedure.`,
    signs: [`Remote buttons no longer work`, `Key recognised intermittently`, `Spare key needed`, `Replacement security module fitted`, `All keys lost and support needs confirmation`],
    jobs: [`Proof-of-ownership and VIN check`, `Remote battery and signal assessment`, `Immobiliser and antenna diagnosis`, `Programming within confirmed model support`, `Start, lock and unlock function test`],
    faq: [
      { q: `What proof do I need for key programming?`, a: `Ask on WhatsApp ${WHATSAPP} which ownership and identity documents to bring for your vehicle. Security work should not proceed without proper ownership verification.` },
      { q: `Can you program a key bought online?`, a: `Compatibility, frequency, part number, lock status and quality vary. Send the VIN and key details; programming cannot be promised before checks.` },
    ],
    related: [`/car-electrical-repair/`, `/ecu-programming-service/`, `/car-battery-replacement/`, `/contact/`],
  },
];
const brandSpecs = [
  {
    path: `/german-car-specialist-dip/`, group: `German`,
    title: `German Car Specialist in DIP 2 Dubai`,
    meta: `Independent BMW, Mercedes-Benz, Audi and MINI maintenance, diagnostics and repair at our DIP 2 workshop in Dubai.`,
    h1: `German Car Specialist in DIP 2`,
    subtitle: `Independent diagnosis and repair for BMW, Mercedes-Benz, Audi and MINI vehicles.`,
    intro: `German vehicles combine detailed service specifications with networked electronics and model-dependent repair procedures.`,
    models: `We accept enquiries for saloons, coupes, hatchbacks, SUVs and performance variants from the listed makes.`,
    makes: [`BMW`, `Mercedes-Benz`, `Audi`, `MINI`],
    issues: [`Scheduled oil, filter and fluid service`, `Cooling-system and AC diagnosis`, `Brake, suspension and steering repair`, `Engine and transmission fault-finding`, `Electrical diagnosis and supported coding enquiries`],
    commonIssues: [
      `1. Engine performance loss, misfire or warning lights`,
      `2. Cooling leaks and overheating in Dubai heat`,
      `3. Gearbox shifting delays or harsh response`,
      `4. Brake vibration, pad wear and fluid condition`,
      `5. Weak cabin AC after sitting in the sun`,
      `6. Steering or suspension noise on Dubai roads`,
      `7. Battery, alternator and electrical faults`,
      `8. Sensor and module communication issues`,
    ],
    related: [`/maintenance-service/`, `/car-gearbox-transmission-service/`, `/check-engine-light-diagnostics/`, `/car-overheating-repair/`],
  },
  {
    path: `/japanese-car-service-dip/`, group: `Japanese`,
    title: `Japanese Car Service in DIP 2 Dubai`,
    meta: `Independent Toyota, Nissan, Lexus, Honda, Mitsubishi, Infiniti, Suzuki and Mazda service and repair in DIP 2.`,
    h1: `Japanese Car Service in DIP 2`,
    subtitle: `Routine maintenance and practical fault diagnosis for Japanese cars, SUVs and pickups.`,
    intro: `Japanese vehicles are known across many different platforms, from simple daily cars to turbocharged, hybrid and four-wheel-drive models.`,
    models: `The workshop accepts enquiries for common passenger cars, SUVs and light pickups, with exact support confirmed from the model and VIN.`,
    makes: [`Toyota and Lexus`, `Nissan and Infiniti`, `Honda`, `Mitsubishi`, `Suzuki`, `Mazda`],
    issues: [`Maintenance to the exact engine and gearbox schedule`, `AC, battery and cooling checks`, `Brake and suspension wear`, `Engine warning and driveability diagnosis`, `Transmission and four-wheel-drive concerns assessed by model`],
    commonIssues: [
      `1. AC that loses cooling in peak summer`,
      `2. CVT or automatic shift hesitation`,
      `3. Battery and charging problems after short trips`,
      `4. Brake and suspension wear on SUVs and pickups`,
      `5. Check-engine or driveability complaints`,
      `6. Overheating or coolant loss`,
      `7. Oil service and filter intervals overdue`,
      `8. Four-wheel-drive or transfer-case concerns assessed by model`,
    ],
    related: [`/maintenance-service/`, `/ac-repair-service/`, `/car-brake-service/`, `/pre-purchase-car-inspection/`],
  },
  {
    path: `/american-car-repair-dip/`, group: `American`,
    title: `American Car Repair in DIP 2 Dubai`,
    meta: `Independent Ford, Chevrolet and GMC service and repair in DIP 2 for AC, brakes, engines, suspension and transmissions.`,
    h1: `American Car Repair in DIP 2`,
    subtitle: `Workshop care for Ford, Chevrolet and GMC cars, SUVs and trucks.`,
    intro: `American vehicles range from passenger cars to large SUVs and pickups, so access, fluids, tyres and load-related wear can vary widely.`,
    models: `We accept Ford, Chevrolet and GMC enquiries and confirm bay, tool, parts and procedure requirements for the exact vehicle.`,
    makes: [`Ford`, `Chevrolet`, `GMC`],
    issues: [`Engine, cooling and AC diagnosis`, `Automatic transmission checks`, `Brake and steering work`, `Suspension noise and ride concerns`, `Battery, charging and electrical faults`],
    commonIssues: [
      `1. Rear and front AC performance on large SUVs`,
      `2. Brake wear on heavier vehicles`,
      `3. Transmission slip or delayed engagement`,
      `4. Cooling and overheating under load`,
      `5. Suspension knocks and tyre wear`,
      `6. Battery and charging faults in the heat`,
      `7. Engine rough running or warning lights`,
      `8. Steering play or power-assist concerns`,
    ],
    related: [`/car-gearbox-transmission-service/`, `/suspension-and-steering-repair/`, `/ac-repair-service/`, `/car-electrical-repair/`],
  },
  {
    path: `/chinese-car-service-dip/`, group: `Chinese`,
    title: `Chinese Car Service in DIP 2 Dubai`,
    meta: `Independent MG, Chery, Jetour, JAC, Geely and BYD service enquiries in DIP 2 for maintenance and mechanical repairs.`,
    h1: `Chinese Car Service in DIP 2`,
    subtitle: `Maintenance and diagnosis with model support checked before parts or software work.`,
    intro: `Chinese vehicle ranges are expanding quickly in Dubai, with petrol, hybrid and electric platforms that can differ greatly even within one brand.`,
    models: `We accept enquiries for supported petrol and electrified models, but software access and high-voltage procedures must be confirmed from the VIN.`,
    makes: [`MG`, `Chery`, `Jetour`, `JAC`, `Geely`, `BYD`],
    issues: [`Scheduled maintenance and filter service`, `Cabin AC, brakes, tyres and suspension`, `12-volt battery and general electrical diagnosis`, `Engine and cooling checks on combustion models`, `Software and high-voltage questions answered on WhatsApp before booking`],
    commonIssues: [
      `1. Cabin AC performance after parking in the sun`,
      `2. Brake pads, discs and fluid on city cars and SUVs`,
      `3. 12-volt battery and charging complaints`,
      `4. Suspension knocks and uneven tyre wear`,
      `5. Scheduled oil and filter service`,
      `6. Engine warning lights on petrol models`,
      `7. Cooling concerns in summer traffic`,
      `8. Software or high-voltage questions confirmed before booking`,
    ],
    related: [`/maintenance-service/`, `/ac-repair-service/`, `/car-electrical-repair/`, `/wheel-alignment-and-tire-balancing/`],
  },
];

const areaSpecs = [
  {
    path: `/car-service-dubai-investment-park/`, area: `Dubai Investment Park`,
    title: `Car Service in Dubai Investment Park | DIP 2`,
    meta: `Car maintenance and repair inside Dubai Investment Park at Master Mechanics Garage LLC in DIP 2, with booking on WhatsApp.`,
    h1: `Car Service in Dubai Investment Park`,
    subtitle: `A full workshop in DIP 2 for local residents, businesses and commuters.`,
    intro: `For drivers based in DIP, the workshop is already inside Dubai Investment Park.`,
    local: `The location serves DIP 1 and DIP 2 drivers, Green Community residents and people working around the industrial and logistics areas.`,
    driving: `Short local runs, long idling at gates and mixed industrial-road use can be hard on batteries, AC, brakes and filters.`,
    headings: [`Workshop location inside DIP 2`, `Services for DIP drivers`, `Local driving and vehicle checks`, `Booking from Dubai Investment Park`],
    related: [`/maintenance-service/`, `/ac-repair-service/`, `/car-brake-service/`, `/contact/`],
  },
  {
    path: `/car-service-jebel-ali/`, area: `Jebel Ali`,
    title: `Car Service Near Jebel Ali | DIP 2 Workshop`,
    meta: `Car service for Jebel Ali drivers from our DIP 2 workshop, including AC, brakes, engines, electrical and maintenance.`,
    h1: `Car Service for Jebel Ali Drivers`,
    subtitle: `Independent workshop support from nearby Dubai Investment Park 2.`,
    intro: `Jebel Ali residents, port-area commuters and business fleets can book repairs at our DIP 2 location.`,
    local: `Routes vary between Jebel Ali Village, Free Zone, Industrial Area and port-side workplaces, so use live navigation to the workshop pin we send on WhatsApp.`,
    driving: `Industrial traffic, motorway use and dusty parking areas can produce a mix of brake wear, tyre concerns and loaded filters.`,
    headings: [`From Jebel Ali to the workshop`, `Repairs and maintenance available`, `Conditions around Jebel Ali`, `Arrange the visit`],
    related: [`/car-service-dubai-investment-park/`, `/maintenance-service/`, `/wheel-alignment-and-tire-balancing/`, `/areas-we-serve/`],
  },
  {
    path: `/car-service-green-community/`, area: `Green Community`,
    title: `Car Service Green Community | Garage in DIP 2`,
    meta: `Car maintenance and repair for Green Community residents at Master Mechanics Garage LLC in nearby DIP 2, Dubai.`,
    h1: `Car Service Near Green Community`,
    subtitle: `Routine servicing and repair from a workshop within the DIP area.`,
    intro: `Green Community drivers can reach our DIP 2 workshop without crossing to the other side of Dubai.`,
    local: `The practical route depends on the gate and current road layout, so request the workshop pin and follow live directions to the DIP 2 workshop.`,
    driving: `Frequent short community trips may not fully warm the engine, while school and commuter traffic adds idling and AC load.`,
    headings: [`A DIP workshop for Green Community`, `What you can book`, `Short trips, heat and traffic`, `Send the car details first`],
    related: [`/car-service-dubai-investment-park/`, `/oil-change-service/`, `/car-battery-replacement/`, `/contact/`],
  },
  {
    path: `/car-service-dubai-south/`, area: `Dubai South`,
    title: `Car Service Dubai South | DIP 2 Workshop`,
    meta: `Car service for Dubai South drivers at our DIP 2 workshop for maintenance, AC, brakes, engines and diagnostics.`,
    h1: `Car Service for Dubai South`,
    subtitle: `Workshop diagnosis and repair in DIP 2 for residents and commuters south of the city.`,
    intro: `Dubai South drivers can book Master Mechanics for maintenance, warning lights and mechanical repairs at the DIP 2 workshop.`,
    local: `Starting points around residential districts, Expo City approaches and logistics areas differ, so use live navigation and allow for peak traffic.`,
    driving: `Long faster roads can reveal wheel vibration and cooling issues, while logistics-area dust and idling increase filter and AC demands.`,
    headings: [`Planning the drive from Dubai South`, `Workshop services in DIP 2`, `Motorway, dust and daily use`, `Booking and collection questions`],
    related: [`/wheel-alignment-and-tire-balancing/`, `/ac-repair-service/`, `/maintenance-service/`, `/areas-we-serve/`],
  },
  {
    path: `/car-service-arabian-ranches/`, area: `Arabian Ranches`,
    title: `Car Service Arabian Ranches | DIP 2 Garage`,
    meta: `Independent car service for Arabian Ranches drivers at our DIP 2 workshop for maintenance, AC, brakes and repair.`,
    h1: `Car Service for Arabian Ranches`,
    subtitle: `Book a planned workshop visit in DIP 2 for servicing, diagnosis or repair.`,
    intro: `Arabian Ranches residents can use our DIP 2 workshop for family cars, SUVs and other supported vehicles.`,
    local: `The route and travel time depend on the Ranches community, road works and traffic, so plan with live directions rather than a fixed-minute claim.`,
    driving: `School runs and short community journeys create stop-start use, while faster connecting roads make tyre balance, brakes and stable cooling important.`,
    headings: [`Getting here from Arabian Ranches`, `Jobs available at Master Mechanics`, `Family driving in Dubai conditions`, `How to arrange service`],
    related: [`/maintenance-service/`, `/car-brake-service/`, `/car-battery-replacement/`, `/areas-we-serve/`],
  },
];

export const expandedByPath = { ...generalPages };

for (const [index, spec] of serviceSpecs.entries()) {
  expandedByPath[spec.path] = servicePage(spec, index);
}
for (const spec of brandSpecs) expandedByPath[spec.path] = brandPage(spec);
for (const spec of areaSpecs) expandedByPath[spec.path] = areaPage(spec);

/**
 * Card/hero images matched to each page’s title, content and keywords.
 * Prefer specific workshop/service photos over the generic under-car shot.
 */
const OG_BY_PATH = {
  '/': '/images/master-mechanics-garage-car-service-dubai-dip.jpg',
  '/services/': '/images/master-mechanics-garage-workshop-dubai-dip-6.jpg',
  '/specializations/': '/images/master-mechanics-garage-bmw-service-dubai.jpg',
  '/about/': '/images/master-mechanics-garage-workshop-dubai-dip-11.jpg',
  '/contact/': '/images/master-mechanics-garage-workshop-dubai-dip-4.jpg',
  '/areas-we-serve/': '/images/master-mechanics-garage-workshop-dubai-dip-11.jpg',
  '/blog/': '/images/master-mechanics-garage-workshop-dubai-dip-6.jpg',
  '/faq/': '/images/master-mechanics-garage-workshop-dubai-dip-4.jpg',
  '/german-car-specialist-dip/': '/images/master-mechanics-garage-bmw-service-dubai.jpg',
  '/japanese-car-service-dip/': '/images/master-mechanics-garage-toyota-service-dubai.jpg',
  '/american-car-repair-dip/': '/images/master-mechanics-garage-chevrolet-service-dubai.jpg',
  '/chinese-car-service-dip/': '/images/master-mechanics-garage-mg-service-dubai.jpg',

  // Services — each mapping checked against title / content / keywords
  '/ac-repair-service/': '/images/master-mechanics-garage-car-ac-compressor-dubai.jpg', // AC service ports & gauges
  '/car-denting-painting-service/': '/images/master-mechanics-garage-car-denting-painting-dubai-dip.jpg',
  '/wheel-alignment-and-tire-balancing/': '/images/master-mechanics-garage-wheel-alignment-balancing-dubai-dip.jpg',
  '/car-brake-service/': '/images/master-mechanics-garage-brake-repair-in-dubai.jpg', // brake disc + caliper
  '/car-electrical-repair/': '/images/master-mechanics-garage-car-electrical-repair-dubai-dip.png', // multimeter in bay
  '/engine-repair-service/': '/images/master-mechanics-garage-car-engine-repair-dubai-dip.jpg', // engine on stand
  '/injector-cleaning-service/': '/images/master-mechanics-garage-workshop-dubai-dip-5.jpg', // AUTOOL injector cleaner
  '/maintenance-service/': '/images/master-mechanics-garage-car-maintenance-dubai-dip.jpg', // scan tablet + open hood
  '/check-engine-light-diagnostics/': '/images/master-mechanics-garage-engine-sensor-repair-dubai.jpg', // engine bay / sensor diagnosis
  '/ecu-programming-service/': '/images/master-mechanics-garage-car-electrical-repair-in-dubai.webp', // laptop live data / module software
  '/car-gearbox-transmission-service/': '/images/master-mechanics-garage-workshop-dubai-dip.jpg', // undercarriage / drivetrain access
  '/suspension-and-steering-repair/': '/images/master-mechanics-garage-workshop-dubai-dip-3.jpg', // undercarriage / wheel inspection
  '/oil-change-service/': '/images/master-mechanics-garage-car-service-workshop-dubai.jpg', // oil pour into filler
  '/car-battery-replacement/': '/images/master-mechanics-garage-affordable-car-engine-service-in-dubai-1.jpg', // hands near battery area
  '/pre-purchase-car-inspection/': '/images/master-mechanics-garage-expert-car-repair-service-in-dubai.jpg', // clipboard inspection
  '/car-detailing-ceramic-coating/': '/images/master-mechanics-garage-best-car-detailing-in-dubai.webp', // paint polishing
  '/rta-vehicle-inspection-service/': '/images/master-mechanics-garage-best-vehicle-maintenance-in-dubai-investment-park.jpg', // checklist at engine
  '/pickup-and-drop-off-car-service/': '/images/master-mechanics-garage-workshop-dubai-dip-11.jpg', // workshop entrance / collection
  '/car-radiator-repair/': '/images/master-mechanics-garage-best-car-cooling-system-repair-in-dubai.webp', // radiator install
  '/car-overheating-repair/': '/images/master-mechanics-garage-auto-repair-dubai.jpg', // open-hood cooling diagnosis
  '/water-pump-replacement/': '/images/master-mechanics-garage-affordable-car-engine-service-in-dubai-2.jpg', // wrench work on engine/cooling side
  '/thermostat-replacement/': '/images/master-mechanics-garage-affordable-car-engine-service-in-dubai.jpg', // under-hood cooling components
  '/coolant-flush-service/': '/images/master-mechanics-garage-workshop-dubai-dip-2.jpg', // bay with fluid containers + lift access
  '/timing-belt-replacement/': '/images/master-mechanics-garage-fuel-injector-service-dubai-dip.jpg', // cylinder head / valve-train access
  '/clutch-repair-service/': '/images/master-mechanics-garage-workshop-dubai-dip-10.jpg', // underbody access with jack
  '/car-key-programming/': '/images/master-mechanics-garage-workshop-dubai-dip-7.jpg', // cabin tablet / immobiliser coding
};

function withOg(page, expanded) {
  const mapped = OG_BY_PATH[page.path];
  const fallback = '/images/master-mechanics-garage-workshop-dubai-dip.jpg';
  // Mapped paths win so service cards stay topic-specific even if seed rows had a generic image.
  const hero = mapped || page.hero_image || page.card_image || fallback;
  return {
    hero_image: hero,
    card_image: mapped || page.card_image || hero,
    og_image_alt: `${expanded.h1 || expanded.title} at Master Mechanics Garage DIP 2`,
  };
}

export function applyExpanded(page) {
  const expanded = expandedByPath[page?.path];
  if (!expanded) return page;
  // Keep specialization “Why choose Master Mechanics for …” hubs; only drop bare
  // legacy “Why choose / Why choose us / Why choose Master Mechanics?” fillers.
  const sections = (expanded.content?.sections || [])
    .filter((section) => !/^why choose( us| master mechanics)?\??$/i.test(String(section?.heading || ``).trim()));
  const og = withOg(page, expanded);

  // Home uses a dedicated React layout (hero/brands/why/services/testimonials).
  // Keep those UI blocks; only refresh SEO head fields + hero subtitle.
  if (page.type === 'home') {
    const prev = page.content || {};
    return {
      ...page,
      ...og,
      title: expanded.title,
      meta_description: expanded.meta_description,
      h1: expanded.h1,
      subtitle: expanded.subtitle,
      content: {
        ...prev,
        hero: {
          ...(prev.hero || {}),
          sub: expanded.subtitle || prev.hero?.sub,
        },
        related: expanded.content?.related || prev.related,
      },
      faq: expanded.faq?.length ? [...expanded.faq] : page.faq,
    };
  }

  // Index pages keep UI fields (highlights/groups) but take expanded intro/sections/faq for SEO body.
  if (page.type === 'services_index' || page.type === 'blog_index' || page.type === 'specializations_index') {
    const prev = page.content || {};
    return {
      ...page,
      ...og,
      title: expanded.title,
      meta_description: expanded.meta_description,
      h1: expanded.h1,
      subtitle: expanded.subtitle,
      content: {
        ...prev,
        intro: [...(expanded.content?.intro || prev.intro || [])],
        sections: sections.length ? sections : prev.sections,
        related: expanded.content?.related || prev.related,
        // Keep specialization make groups for the Specialize index UI.
        groups: prev.groups || expanded.content?.groups,
      },
      faq: expanded.faq?.length ? [...expanded.faq] : page.faq,
    };
  }

  return {
    ...page,
    ...og,
    title: expanded.title,
    meta_description: expanded.meta_description,
    h1: expanded.h1,
    subtitle: expanded.subtitle,
    // Article-style keepers: replace content wholesale so legacy blocks cannot linger.
    content: {
      ...(expanded.content || {}),
      intro: [...(expanded.content?.intro || [])],
      sections,
      related: expanded.content?.related || page.content?.related,
      // Keep SEO keywords from seoOverlay (applyPageSeo runs before expand).
      keywords: page.content?.keywords || expanded.content?.keywords,
    },
    faq: [...(expanded.faq || [])],
  };
}
