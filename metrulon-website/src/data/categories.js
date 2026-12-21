/**
 * @typedef {Object} Category
 * @property {string} slug          URL segment: /products/[slug]
 * @property {string} name
 * @property {'pipe'|'elbow'|'forged'|'flange'|'olet'|'bolt'|'plate'|'ring'} icon  key used by CategoryIcon
 * @property {string} short         one line for cards
 * @property {string} description   intro paragraph for the category page
 * @property {{q: string, a: string}[]} faqs  3 to 5 buyer questions (rendered + FAQPage JSON-LD)
 */

const commonFaqs = (what) => [
  {
    q: `What certificates come with ${what}?`,
    a: 'Every order ships with a Mill Test Certificate (EN 10204 3.1). EN 10204 3.2 certification through a third-party inspector is available on request.',
  },
  {
    q: 'What is the minimum order quantity?',
    a: 'Ex-stock items can be supplied in small quantities. For made-to-order sizes the minimum depends on the size and grade, so send the list and we will confirm it in the quote.',
  },
  {
    q: 'Can material be inspected before dispatch?',
    a: 'Yes. Buyers can witness dimensional, PMI and hydro tests at our Vasai plants, or appoint a third-party inspection agency.',
  },
  {
    q: 'Do you export, and how is the material packed?',
    a: 'We export from Mumbai (Nhava Sheva). Export packing uses wooden crates or bundles with end caps and VCI protection, marked as per the purchase order.',
  },
]

/** @type {Category[]} */
export const categories = [
  {
    slug: 'pipes-and-tubes',
    name: 'Pipes and Tubes',
    icon: 'pipe',
    short: 'Seamless, ERW and welded pipes in carbon, alloy, stainless, duplex and nickel grades.',
    description:
      'Seamless and welded pipes and tubes for process piping, boilers, heat exchangers and structural use, supplied with mill test certificates.',
    faqs: [
      {
        q: 'Which standards do your steel pipes follow?',
        a: 'Carbon steel pipes follow ASTM A106, A53 and API 5L. Stainless pipes follow ASTM A312 and A358, alloy pipes ASTM A335, and duplex pipes ASTM A790 and A928.',
      },
      ...commonFaqs('pipes and tubes'),
    ],
  },
  {
    slug: 'butt-weld-fittings',
    name: 'Butt Weld Fittings',
    icon: 'elbow',
    short: 'Elbows, tees, reducers, caps, stub ends, return bends and crosses.',
    description:
      'Butt weld fittings made to ASME B16.9 and MSS SP-75 in all common materials, with bevelled ends ready for site welding.',
    faqs: [
      {
        q: 'Which standards apply to butt weld fittings?',
        a: 'Dimensions follow ASME B16.9 (and MSS SP-75 for high-yield fittings). Material standards include ASTM A234 WPB, A403 and A420.',
      },
      ...commonFaqs('butt weld fittings'),
    ],
  },
  {
    slug: 'forged-fittings',
    name: 'Forged Fittings',
    icon: 'forged',
    short: 'Socket weld and threaded fittings in Class 3000, 6000 and 9000.',
    description:
      'High-pressure forged fittings to ASME B16.11 for small-bore lines: elbows, tees, couplings, unions, plugs, bushings, caps and crosses.',
    faqs: [
      {
        q: 'What is the difference between Class 3000, 6000 and 9000?',
        a: 'The class sets the pressure rating and wall thickness. Threaded fittings are made in Class 2000, 3000 and 6000. Socket weld fittings are made in Class 3000, 6000 and 9000.',
      },
      ...commonFaqs('forged fittings'),
    ],
  },
  {
    slug: 'flanges',
    name: 'Flanges',
    icon: 'flange',
    short: 'Weld neck, slip-on, blind, socket weld, threaded, lap joint and specials.',
    description:
      'Forged flanges to ASME B16.5, B16.47, DIN, EN and BS standards in pressure classes 150 to 2500.',
    faqs: [
      {
        q: 'Which flange standards do you supply?',
        a: 'ASME B16.5 and B16.47 (Series A and B), DIN 2576 and 2633, EN 1092-1 and BS 4504 / BS 10.',
      },
      {
        q: 'Which facing types are available?',
        a: 'Raised face, flat face, ring-type joint, tongue and groove, and male and female faces.',
      },
      ...commonFaqs('flanges'),
    ],
  },
  {
    slug: 'olets-and-bends',
    name: 'Olets and Bends',
    icon: 'olet',
    short: 'Weldolet, sockolet, threadolet and more, plus pipe and induction bends.',
    description:
      'Branch connection fittings to MSS SP-97 and pipe bends made on in-house bending equipment, in all common materials.',
    faqs: [
      {
        q: 'What is an olet used for?',
        a: 'An olet is a reinforced branch fitting welded to the run pipe, so a branch can be taken off without a full tee.',
      },
      {
        q: 'What bend radii can you make?',
        a: 'Common radii are 3D and 5D. Other radii and angles can be made to drawing.',
      },
      ...commonFaqs('olets and bends'),
    ],
  },
  {
    slug: 'fasteners-and-gaskets',
    name: 'Fasteners and Gaskets',
    icon: 'bolt',
    short: 'Stud bolts, hex bolts, nuts, washers, spiral wound and ring joint gaskets.',
    description:
      'Flange-joint hardware and sealing products that match the pressure class and material of the piping system.',
    faqs: [
      {
        q: 'Which bolting grades do you supply?',
        a: 'ASTM A193 B7, B7M and B8 / B8M studs with ASTM A194 2H, 2HM and 8 / 8M nuts.',
      },
      {
        q: 'Which gasket types are available?',
        a: 'Spiral wound gaskets to ASME B16.20 and ring-type joint gaskets in soft iron, low-carbon steel and stainless steel.',
      },
      ...commonFaqs('fasteners and gaskets'),
    ],
  },
  {
    slug: 'plates-sheets-bars',
    name: 'Plates, Sheets and Bars',
    icon: 'plate',
    short: 'Plates, sheets, coils, round bars, angles, channels and flats.',
    description:
      'Flat and long products in carbon, alloy and stainless steel, cut to size on request.',
    faqs: [
      {
        q: 'Can plates be cut to size?',
        a: 'Yes. Plates and sheets can be cut by plasma or shearing to your dimensions.',
      },
      ...commonFaqs('plates, sheets and bars'),
    ],
  },
  {
    slug: 'forgings',
    name: 'Forgings',
    icon: 'ring',
    short: 'Rings, circles, shafts, round bars and custom forged parts.',
    description:
      'Open-die and ring-rolled forgings supplied in the rough, heat-treated or machined condition to drawing.',
    faqs: [
      {
        q: 'Can you make forgings to a customer drawing?',
        a: 'Yes. Send the drawing, grade and quantity. We quote the forged weight, heat treatment and machining allowance.',
      },
      ...commonFaqs('forgings'),
    ],
  },
]

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
