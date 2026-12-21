export interface Category {
  slug: string
  name: string
  icon: 'pipe' | 'elbow' | 'forged' | 'flange' | 'olet' | 'bolt' | 'plate' | 'ring'
  short: string
  description: string
}

export const categories: Category[] = [
  {
    slug: 'pipes-and-tubes',
    name: 'Pipes and Tubes',
    icon: 'pipe',
    short: 'Seamless, ERW and welded pipes in carbon, alloy, stainless, duplex and nickel grades.',
    description:
      'Seamless and welded pipes and tubes for process piping, boilers, heat exchangers and structural use, supplied with mill test certificates.',
  },
  {
    slug: 'butt-weld-fittings',
    name: 'Butt Weld Fittings',
    icon: 'elbow',
    short: 'Elbows, tees, reducers, caps, stub ends, return bends and crosses.',
    description:
      'Butt weld fittings made to ASME B16.9 and MSS SP-75 in all common materials, with bevelled ends ready for site welding.',
  },
  {
    slug: 'forged-fittings',
    name: 'Forged Fittings',
    icon: 'forged',
    short: 'Socket weld and threaded fittings in Class 3000, 6000 and 9000.',
    description:
      'High-pressure forged fittings to ASME B16.11 for small-bore lines: elbows, tees, couplings, unions, plugs, bushings, caps and crosses.',
  },
  {
    slug: 'flanges',
    name: 'Flanges',
    icon: 'flange',
    short: 'Weld neck, slip-on, blind, socket weld, threaded, lap joint and specials.',
    description:
      'Forged flanges to ASME B16.5, B16.47, DIN, EN and BS standards in pressure classes 150 to 2500.',
  },
  {
    slug: 'olets-and-bends',
    name: 'Olets and Bends',
    icon: 'olet',
    short: 'Weldolet, sockolet, threadolet and more, plus pipe and induction bends.',
    description:
      'Branch connection fittings to MSS SP-97 and pipe bends made on in-house bending equipment, in all common materials.',
  },
  {
    slug: 'fasteners-and-gaskets',
    name: 'Fasteners and Gaskets',
    icon: 'bolt',
    short: 'Stud bolts, hex bolts, nuts, washers, spiral wound and ring joint gaskets.',
    description:
      'Flange-joint hardware and sealing products that match the pressure class and material of the piping system.',
  },
  {
    slug: 'plates-sheets-bars',
    name: 'Plates, Sheets and Bars',
    icon: 'plate',
    short: 'Plates, sheets, coils, round bars, angles, channels and flats.',
    description:
      'Flat and long products in carbon, alloy and stainless steel, cut to size on request.',
  },
  {
    slug: 'forgings',
    name: 'Forgings',
    icon: 'ring',
    short: 'Rings, circles, shafts, round bars and custom forged parts.',
    description:
      'Open-die and ring-rolled forgings supplied in the rough, heat-treated or machined condition to drawing.',
  },
]

export const getCategory = (slug?: string) => categories.find((c) => c.slug === slug)
