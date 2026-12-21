/**
 * @typedef {Object} Product
 * @property {string} slug
 * @property {string} category        a category slug from categories.js
 * @property {string} name
 * @property {string} short           one line for cards and meta descriptions
 * @property {string} description     longer paragraph for the product page
 * @property {string[]} grades
 * @property {string[]} standards
 * @property {string} size            size range
 * @property {string} schedule        schedule, class or thickness
 * @property {string} endType
 * @property {string} finish
 * @property {string[]} applications
 * @property {string[]} images        file names in /public/images/products/ (leave empty to use the category placeholder)
 * @property {boolean} [featured]     shown in the home page carousel
 *
 * To add a product: copy an entry, change the fields, and drop its photo in public/images/products/.
 */

import { productImages } from './product-images.js'
import { illustrativeImages } from './illustrative-images.js'

const mk = (category, name, f) => {
  const slug = name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return { slug, category, name, images: [], featured: false, ...f }
}

const CS_GRADES = ['ASTM A106 Gr.B', 'ASTM A53 Gr.B', 'API 5L Gr.B', 'API 5L X42-X65']
const SS_GRADES = ['304 / 304L', '316 / 316L', '321 / 321H', '310S', '347 / 347H']
const SS_FIT = ['ASTM A403 WP304 / 304L', 'WP316 / 316L', 'WP321', 'WP347']

/** @type {Product[]} */
const baseProducts = [
  // A. Pipes and Tubes
  mk('pipes-and-tubes', 'Carbon Steel Seamless Pipes', {
    short: 'Seamless carbon steel pipes to ASTM A106 Gr.B, A53 and API 5L for high-temperature and pressure service.',
    description:
      'Hot-finished seamless pipes for refinery, power and process lines. Each length is hydro tested and supplied with a mill test certificate showing heat number, chemistry and mechanical properties.',
    grades: CS_GRADES,
    standards: ['ASTM A106', 'ASTM A53', 'API 5L', 'ASME B36.10M'],
    size: '1/2" to 24" NB (21.3 to 610 mm OD)',
    schedule: 'SCH 20 to XXS',
    endType: 'Plain end, bevelled end',
    finish: 'Black, varnished or 3LPE coated',
    applications: ['Oil and gas lines', 'Boiler feed lines', 'Process piping', 'Steam lines'],
    featured: true,
  }),
  mk('pipes-and-tubes', 'Carbon Steel ERW Welded Pipes', {
    short: 'ERW and welded carbon steel pipes for water, gas and general structural use.',
    description:
      'Electric resistance welded pipes with a consistent wall and a tested weld seam. A cost-effective choice for water, air, low-pressure gas and structural work.',
    grades: ['ASTM A53 Gr.A / B', 'API 5L Gr.B', 'IS 1239', 'IS 3589'],
    standards: ['ASTM A53', 'API 5L', 'IS 1239', 'IS 3589'],
    size: '1/2" to 24" NB',
    schedule: 'SCH 10 to SCH 80, 2 to 16 mm wall',
    endType: 'Plain end, bevelled end, threaded',
    finish: 'Black, galvanized, varnished',
    applications: ['Water supply', 'Fire fighting lines', 'Low-pressure gas', 'Structural frames'],
  }),
  mk('pipes-and-tubes', 'Stainless Steel Seamless and Welded Pipes', {
    short: 'Austenitic stainless pipes in 304/304L, 316/316L, 321, 310S and 347, seamless and welded.',
    description:
      'Stainless pipes for corrosive, high-purity and high-temperature service. Supplied annealed and pickled, with PMI and intergranular corrosion testing available.',
    grades: SS_GRADES,
    standards: ['ASTM A312', 'ASTM A358', 'ASTM A269', 'ASME B36.19M'],
    size: '1/8" to 24" NB',
    schedule: 'SCH 5S, 10S, 40S, 80S and above',
    endType: 'Plain end, bevelled end',
    finish: 'Annealed and pickled, polished on request',
    applications: ['Chemical plants', 'Food and pharma', 'Heat exchangers', 'Desalination'],
    featured: true,
  }),
  mk('pipes-and-tubes', 'Alloy Steel Pipes', {
    short: 'Chrome-moly alloy pipes in P5, P9, P11, P22 and P91 for high-temperature service.',
    description:
      'Seamless chrome-moly pipes for power station and refinery piping above 400 °C. Normalized and tempered, with heat-treatment records on the test certificate.',
    grades: ['ASTM A335 P5', 'P9', 'P11', 'P22', 'P91'],
    standards: ['ASTM A335', 'ASME B36.10M'],
    size: '1/2" to 24" NB',
    schedule: 'SCH 40 to XXS',
    endType: 'Bevelled end',
    finish: 'Black, varnished',
    applications: ['Power plants', 'Refineries', 'Superheater lines', 'Steam headers'],
  }),
  mk('pipes-and-tubes', 'Duplex and Super Duplex Pipes', {
    short: 'Duplex S31803 / S32205 and super duplex S32750 / S32760 pipes for chloride and offshore service.',
    description:
      'Two-phase stainless pipes with high strength and resistance to chloride stress corrosion cracking. Ferrite content and corrosion tests are done on request.',
    grades: ['UNS S31803', 'UNS S32205', 'UNS S32750', 'UNS S32760'],
    standards: ['ASTM A790', 'ASTM A928', 'ASTM A789'],
    size: '1/2" to 20" NB',
    schedule: 'SCH 10S to SCH 160',
    endType: 'Plain end, bevelled end',
    finish: 'Solution annealed and pickled',
    applications: ['Offshore platforms', 'Desalination', 'Seawater cooling', 'Chemical process'],
  }),
  mk('pipes-and-tubes', 'Nickel Alloy Pipes', {
    short: 'Inconel, Incoloy, Monel and Hastelloy pipes for severe corrosion and heat.',
    description:
      'Nickel-base pipes for acids, high-temperature gases and seawater. Each lot is supplied with PMI-verified chemistry.',
    grades: ['Inconel 600 / 625 / 825', 'Incoloy 800 / 800H', 'Monel 400', 'Hastelloy C276'],
    standards: ['ASTM B167', 'ASTM B444', 'ASTM B165', 'ASTM B622'],
    size: '1/2" to 12" NB',
    schedule: 'SCH 10S to SCH 80S',
    endType: 'Plain end, bevelled end',
    finish: 'Annealed and pickled',
    applications: ['Acid plants', 'Furnace tubing', 'Marine systems', 'Aerospace'],
  }),
  mk('pipes-and-tubes', 'Boiler, Heat Exchanger and IBR Tubes', {
    short: 'Seamless boiler tubes and heat exchanger tubes, IBR certified on request.',
    description:
      'Cold-drawn and hot-finished tubes for boilers, condensers and heat exchangers. IBR (Indian Boiler Regulations) certification is arranged through an approved authority.',
    grades: ['ASTM A192', 'ASTM A213 T11 / T22 / T91', 'ASTM A179', 'ASTM A210 A1', 'ASTM A249 TP304 / 316'],
    standards: ['ASTM A192', 'ASTM A213', 'ASTM A179', 'ASTM A210', 'IBR'],
    size: '12.7 to 114.3 mm OD',
    schedule: '1.0 to 12.5 mm wall (BWG 20 to 4)',
    endType: 'Plain end, cut to length',
    finish: 'Cold drawn, bright annealed, black',
    applications: ['Boilers', 'Heat exchangers', 'Condensers', 'Superheaters'],
  }),
  mk('pipes-and-tubes', 'Square and Rectangular Hollow Sections', {
    short: 'Square and rectangular hollow sections in carbon and stainless steel.',
    description:
      'Welded hollow sections for structural frames, machine bases and architectural work, cut to length on request.',
    grades: ['IS 4923 Yst 310', 'ASTM A500 Gr.B', 'EN 10219 S355', 'SS 304 / 316'],
    standards: ['IS 4923', 'ASTM A500', 'EN 10219', 'ASTM A554'],
    size: '20 x 20 to 300 x 300 mm (SHS), 40 x 20 to 400 x 200 mm (RHS)',
    schedule: '1.5 to 16 mm wall',
    endType: 'Plain end, cut to length',
    finish: 'Black, galvanized, polished (SS)',
    applications: ['Structural frames', 'Machine bases', 'Handrails', 'Architectural work'],
  }),

  // B. Butt Weld Fittings
  mk('butt-weld-fittings', 'Butt Weld Elbows', {
    short: '45°, 90° and 180° elbows in long and short radius, seamless and welded.',
    description:
      'Elbows change the direction of flow. Long radius (1.5D) is the standard choice; short radius (1D) suits tight spaces. Available in seamless and welded construction.',
    grades: ['ASTM A234 WPB', 'WPC', 'WP11 / WP22', ...SS_FIT],
    standards: ['ASME B16.9', 'MSS SP-43', 'ASTM A234', 'ASTM A403'],
    size: '1/2" to 48" NB',
    schedule: 'SCH 5S to XXS',
    endType: 'Butt weld, bevelled',
    finish: 'Black painted, varnished, pickled (SS)',
    applications: ['Process piping', 'Pipelines', 'Power plants', 'Water treatment'],
    featured: true,
  }),
  mk('butt-weld-fittings', 'Butt Weld Tees', {
    short: 'Equal and reducing tees for branch connections in butt weld piping.',
    description:
      'Tees join a branch line to the main run. Equal tees have the same size on all three ends; reducing tees have a smaller branch.',
    grades: ['ASTM A234 WPB', 'WPC', 'WP11 / WP22', ...SS_FIT],
    standards: ['ASME B16.9', 'MSS SP-75', 'ASTM A234', 'ASTM A403'],
    size: '1/2" to 48" NB',
    schedule: 'SCH 5S to XXS',
    endType: 'Butt weld, bevelled',
    finish: 'Black painted, varnished, pickled (SS)',
    applications: ['Branch lines', 'Headers', 'Process piping', 'Fire fighting'],
  }),
  mk('butt-weld-fittings', 'Butt Weld Reducers', {
    short: 'Concentric and eccentric reducers for changing line size.',
    description:
      'Concentric reducers keep both axes in line. Eccentric reducers have a flat side, used on pump suction lines to avoid air pockets.',
    grades: ['ASTM A234 WPB', 'WP11 / WP22', ...SS_FIT],
    standards: ['ASME B16.9', 'ASTM A234', 'ASTM A403'],
    size: '1/2" x 1/4" to 48" x 46"',
    schedule: 'SCH 5S to XXS',
    endType: 'Butt weld, bevelled',
    finish: 'Black painted, varnished, pickled (SS)',
    applications: ['Pump suction', 'Pipe size transition', 'Process piping'],
  }),
  mk('butt-weld-fittings', 'Butt Weld Caps', {
    short: 'Elliptical end caps to close the end of a pipe run.',
    description:
      'Formed caps with a 2:1 elliptical profile, supplied with a bevelled end for welding to the pipe.',
    grades: ['ASTM A234 WPB', 'WP11 / WP22', ...SS_FIT],
    standards: ['ASME B16.9', 'ASTM A234', 'ASTM A403'],
    size: '1/2" to 48" NB',
    schedule: 'SCH 5S to XXS',
    endType: 'Butt weld, bevelled',
    finish: 'Black painted, varnished, pickled (SS)',
    applications: ['Pipe end closure', 'Pressure vessels', 'Test closures'],
  }),
  mk('butt-weld-fittings', 'Stub Ends', {
    short: 'Short and long pattern stub ends for lap joint flanges.',
    description:
      'Stub ends are welded to the pipe and fitted with a loose lap joint flange, which allows easy bolt-hole alignment and low-cost flanged joints in expensive alloys.',
    grades: ['ASTM A234 WPB', 'WP11 / WP22', ...SS_FIT],
    standards: ['ASME B16.9', 'MSS SP-43', 'ASTM A403'],
    size: '1/2" to 24" NB',
    schedule: 'SCH 5S to SCH 160',
    endType: 'Butt weld one side, lapped face on the other',
    finish: 'Black painted, pickled (SS)',
    applications: ['Lap joint flanged piping', 'Frequently dismantled lines'],
  }),
  mk('butt-weld-fittings', 'Return Bends', {
    short: '180° return bends in long and short radius.',
    description:
      'Return bends turn a line through 180°. Common in heat exchanger, furnace and coil assemblies.',
    grades: ['ASTM A234 WPB', 'WP11 / WP22', ...SS_FIT],
    standards: ['ASME B16.9', 'ASTM A234', 'ASTM A403'],
    size: '1/2" to 24" NB',
    schedule: 'SCH 10S to XXS',
    endType: 'Butt weld, bevelled',
    finish: 'Black painted, pickled (SS)',
    applications: ['Heat exchangers', 'Furnace coils', 'Boilers'],
  }),
  mk('butt-weld-fittings', 'Butt Weld Crosses', {
    short: 'Equal and reducing crosses for four-way connections.',
    description:
      'Crosses provide two branch connections opposite each other on a run. Used where space is limited.',
    grades: ['ASTM A234 WPB', 'WP11 / WP22', ...SS_FIT],
    standards: ['ASME B16.9', 'ASTM A234', 'ASTM A403'],
    size: '1/2" to 24" NB',
    schedule: 'SCH 5S to XXS',
    endType: 'Butt weld, bevelled',
    finish: 'Black painted, pickled (SS)',
    applications: ['Manifolds', 'Process headers'],
  }),

  // C. Forged Fittings
  mk('forged-fittings', 'Socket Weld Elbows and Tees', {
    short: 'Class 3000, 6000 and 9000 socket weld elbows (45°, 90°) and tees.',
    description:
      'Forged fittings for small-bore high-pressure lines. The pipe is inserted into the socket and fillet welded.',
    grades: ['ASTM A105', 'A182 F11 / F22', 'A182 F304 / F304L / F316 / F316L'],
    standards: ['ASME B16.11', 'MSS SP-79', 'BS 3799'],
    size: '1/8" to 4" NB',
    schedule: 'Class 3000 / 6000 / 9000',
    endType: 'Socket weld',
    finish: 'Plain, black painted, pickled (SS)',
    applications: ['Instrument lines', 'Steam and hydrocarbon lines', 'Hydraulic systems'],
    featured: true,
  }),
  mk('forged-fittings', 'Threaded Elbows and Tees', {
    short: 'Class 2000, 3000 and 6000 threaded elbows and tees, NPT or BSP.',
    description:
      'Threaded fittings for lines that need no welding. Supplied with NPT threads to ASME B1.20.1 or BSP on request.',
    grades: ['ASTM A105', 'A182 F304 / F316', 'A350 LF2'],
    standards: ['ASME B16.11', 'ASME B1.20.1'],
    size: '1/8" to 4" NB',
    schedule: 'Class 2000 / 3000 / 6000',
    endType: 'Threaded (NPT, BSP)',
    finish: 'Plain, galvanized, pickled (SS)',
    applications: ['Water and air lines', 'Utility piping', 'Instrument lines'],
  }),
  mk('forged-fittings', 'Couplings and Unions', {
    short: 'Full and half couplings, and ground-joint unions.',
    description:
      'Couplings join two pipes in line. Unions allow a line to be taken apart for maintenance without cutting.',
    grades: ['ASTM A105', 'A182 F304 / F316', 'A350 LF2'],
    standards: ['ASME B16.11', 'MSS SP-83'],
    size: '1/8" to 4" NB',
    schedule: 'Class 3000 / 6000',
    endType: 'Socket weld, threaded',
    finish: 'Plain, pickled (SS)',
    applications: ['Maintenance joints', 'Instrument lines', 'Skid piping'],
  }),
  mk('forged-fittings', 'Plugs, Bushings and Caps', {
    short: 'Hex and square head plugs, hex bushings and forged caps.',
    description:
      'Plugs close a threaded opening. Bushings reduce a threaded port to a smaller size. Forged caps end a threaded or socket weld line.',
    grades: ['ASTM A105', 'A182 F304 / F316'],
    standards: ['ASME B16.11'],
    size: '1/8" to 4" NB',
    schedule: 'Class 3000 / 6000',
    endType: 'Threaded, socket weld',
    finish: 'Plain, pickled (SS)',
    applications: ['Line ends', 'Port reduction', 'Test connections'],
  }),
  mk('forged-fittings', 'Forged Crosses', {
    short: 'Socket weld and threaded forged crosses.',
    description: 'Four-way forged crosses for small-bore manifolds and instrument headers.',
    grades: ['ASTM A105', 'A182 F304 / F316'],
    standards: ['ASME B16.11'],
    size: '1/8" to 2" NB',
    schedule: 'Class 3000 / 6000',
    endType: 'Socket weld, threaded',
    finish: 'Plain, pickled (SS)',
    applications: ['Manifolds', 'Instrument headers'],
  }),

  // D. Flanges
  mk('flanges', 'Weld Neck Flanges', {
    short: 'Weld neck flanges with a tapered hub for high-pressure and high-temperature piping.',
    description:
      'The tapered hub transfers stress from the flange to the pipe, which makes weld neck flanges the standard choice for severe service.',
    grades: ['ASTM A105', 'A350 LF2', 'A182 F11 / F22', 'A182 F304 / F316 / F321'],
    standards: ['ASME B16.5', 'ASME B16.47 A/B', 'DIN 2631', 'EN 1092-1', 'BS 4504'],
    size: '1/2" to 60" NB',
    schedule: 'Class 150 to 2500',
    endType: 'Butt weld',
    finish: 'Raised face, flat face, RTJ',
    applications: ['Refineries', 'Power plants', 'High-pressure lines'],
    featured: true,
  }),
  mk('flanges', 'Slip-On Flanges', {
    short: 'Slip-on flanges that slide over the pipe and are fillet welded.',
    description: 'Lower cost than weld neck flanges and easier to align, used for moderate-pressure lines.',
    grades: ['ASTM A105', 'A182 F304 / F316'],
    standards: ['ASME B16.5', 'DIN 2576', 'EN 1092-1', 'BS 4504'],
    size: '1/2" to 24" NB',
    schedule: 'Class 150 to 600',
    endType: 'Slip-on, fillet weld',
    finish: 'Raised face, flat face',
    applications: ['Water lines', 'Utility piping', 'Low-pressure process'],
  }),
  mk('flanges', 'Blind Flanges', {
    short: 'Blind flanges to close the end of a piping system or a nozzle.',
    description: 'Solid flanges without a bore. They allow access to the line and can be removed for inspection.',
    grades: ['ASTM A105', 'A182 F304 / F316', 'A350 LF2'],
    standards: ['ASME B16.5', 'ASME B16.47', 'EN 1092-1'],
    size: '1/2" to 60" NB',
    schedule: 'Class 150 to 2500',
    endType: 'Blind, bolted',
    finish: 'Raised face, flat face, RTJ',
    applications: ['Line ends', 'Vessel nozzles', 'Test closures'],
  }),
  mk('flanges', 'Socket Weld and Threaded Flanges', {
    short: 'Small-bore socket weld and threaded flanges.',
    description: 'Socket weld flanges avoid beveling, and threaded flanges need no welding at all.',
    grades: ['ASTM A105', 'A182 F304 / F316'],
    standards: ['ASME B16.5'],
    size: '1/2" to 4" NB',
    schedule: 'Class 150 to 1500',
    endType: 'Socket weld, threaded',
    finish: 'Raised face, flat face',
    applications: ['Instrument lines', 'Small-bore utility'],
  }),
  mk('flanges', 'Lap Joint Flanges', {
    short: 'Lap joint flanges used with stub ends.',
    description: 'The loose flange rotates around the stub end, which makes bolt-hole alignment easy.',
    grades: ['ASTM A105', 'A182 F304 / F316'],
    standards: ['ASME B16.5'],
    size: '1/2" to 24" NB',
    schedule: 'Class 150 to 600',
    endType: 'Lap joint',
    finish: 'Flat face',
    applications: ['Alloy piping systems', 'Frequently dismantled lines'],
  }),
  mk('flanges', 'Orifice Flanges', {
    short: 'Orifice flange sets with tapping points for flow measurement.',
    description: 'Supplied in pairs with jack screws and radial tappings, to ASME B16.36.',
    grades: ['ASTM A105', 'A182 F304 / F316'],
    standards: ['ASME B16.36'],
    size: '1" to 24" NB',
    schedule: 'Class 300 to 2500',
    endType: 'Weld neck',
    finish: 'Raised face, RTJ',
    applications: ['Flow measurement', 'Gas and steam metering'],
  }),
  mk('flanges', 'Spectacle Blind Flanges', {
    short: 'Spectacle blinds that combine a blind and a spacer in one plate.',
    description: 'Flipping the figure-eight plate isolates or opens a line without removing the spool piece.',
    grades: ['ASTM A105', 'A516 Gr.70', 'SS 304 / 316'],
    standards: ['ASME B16.48', 'API 590'],
    size: '1/2" to 24" NB',
    schedule: 'Class 150 to 2500',
    endType: 'Plate, between flanges',
    finish: 'Plain, painted',
    applications: ['Line isolation', 'Maintenance shutdowns'],
  }),
  mk('flanges', 'Long Weld Neck Flanges', {
    short: 'Extended-hub weld neck flanges for vessel and column nozzles.',
    description: 'A long hub replaces a flange plus a nozzle pipe section, to reduce welds.',
    grades: ['ASTM A105', 'A182 F11 / F22', 'A182 F304 / F316'],
    standards: ['ASME B16.5', 'ASME B16.47'],
    size: '1/2" to 24" NB',
    schedule: 'Class 150 to 1500',
    endType: 'Butt weld',
    finish: 'Raised face, RTJ',
    applications: ['Pressure vessels', 'Columns', 'Heat exchanger nozzles'],
  }),

  // E. Olets and Bends
  mk('olets-and-bends', 'Weldolet', {
    short: 'Butt weld branch fitting for forged-in reinforcement on the run pipe.',
    description: 'The Weldolet is welded to the run pipe and its bevelled end is butt welded to the branch pipe.',
    grades: ['ASTM A105', 'A182 F11 / F22', 'A182 F304 / F316', 'A350 LF2'],
    standards: ['MSS SP-97', 'ASME B16.9'],
    size: '1/8" to 24" NB',
    schedule: 'Matching run pipe schedule, up to XXS',
    endType: 'Butt weld',
    finish: 'Plain, pickled (SS)',
    applications: ['Branch connections', 'Instrument tappings'],
    featured: true,
  }),
  mk('olets-and-bends', 'Sockolet and Threadolet', {
    short: 'Socket weld and threaded outlet fittings for small branches.',
    description: 'Sockolets take a socket weld branch. Threadolets take a threaded branch, in Class 3000 and 6000.',
    grades: ['ASTM A105', 'A182 F304 / F316'],
    standards: ['MSS SP-97', 'ASME B16.11'],
    size: '1/8" to 4" NB',
    schedule: 'Class 3000 / 6000',
    endType: 'Socket weld, threaded',
    finish: 'Plain, pickled (SS)',
    applications: ['Drains and vents', 'Instrument branches'],
  }),
  mk('olets-and-bends', 'Elbolet, Nipolet and Latrolet', {
    short: 'Specialist outlets: Elbolet for elbows, Nipolet for nipples, Latrolet for 45° branches.',
    description: 'Elbolets are welded on elbows, Nipolets give a pipe-length outlet, and Latrolets give a 45° lateral branch.',
    grades: ['ASTM A105', 'A182 F11 / F22', 'A182 F304 / F316'],
    standards: ['MSS SP-97'],
    size: '1/8" to 6" NB',
    schedule: 'Class 3000 / 6000, SCH 40 to XXS',
    endType: 'Butt weld, socket weld, threaded',
    finish: 'Plain, pickled (SS)',
    applications: ['Elbow taps', 'Angled branches', 'Sample points'],
  }),
  mk('olets-and-bends', 'Sweepolet', {
    short: 'Contoured branch fitting with a smooth flow path for large run pipes.',
    description: 'Sweepolet has a saddle-shaped base and a tapered neck that reduces stress at the weld.',
    grades: ['ASTM A105', 'A182 F11 / F22', 'A182 F304 / F316'],
    standards: ['MSS SP-97'],
    size: '1/2" to 48" NB',
    schedule: 'Matching run pipe schedule',
    endType: 'Butt weld',
    finish: 'Plain, pickled (SS)',
    applications: ['Large-bore branches', 'Pipelines'],
  }),
  mk('olets-and-bends', 'Pipe Bends', {
    short: '3D and 5D pipe bends in carbon, alloy and stainless steel.',
    description: 'Bends made from seamless or welded pipe in any angle up to 180°, with tangents to your drawing.',
    grades: ['ASTM A106 Gr.B', 'A335 P11 / P22', 'A312 TP304 / 316'],
    standards: ['ASME B16.49', 'ASME B31.3'],
    size: '1/2" to 24" NB',
    schedule: 'SCH 10 to XXS',
    endType: 'Plain end, bevelled end',
    finish: 'Black, pickled (SS)',
    applications: ['Pipelines', 'Boiler piping', 'Skid piping'],
  }),
  mk('olets-and-bends', 'Induction Bends', {
    short: 'Hot-formed induction bends for pipelines and power plants.',
    description: 'Induction bending gives smooth, wrinkle-free bends in larger sizes with heat treatment after bending.',
    grades: ['API 5L X42-X70', 'ASTM A106 Gr.B', 'A335 P11 / P22 / P91'],
    standards: ['ASME B16.49', 'MSS SP-75'],
    size: '2" to 48" NB',
    schedule: 'Up to 60 mm wall',
    endType: 'Bevelled with tangents',
    finish: 'Black, coated',
    applications: ['Cross-country pipelines', 'Power plants', 'Refineries'],
  }),

  // F. Fasteners and Gaskets
  mk('fasteners-and-gaskets', 'Stud Bolts and Nuts', {
    short: 'Fully threaded stud bolts with heavy hex nuts for flange joints.',
    description: 'Studs and nuts supplied as matched sets. Coatings such as PTFE and zinc are available for corrosion resistance.',
    grades: ['ASTM A193 B7 / B7M', 'A193 B8 / B8M', 'A194 2H / 2HM / 8 / 8M'],
    standards: ['ASTM A193', 'ASTM A194', 'ASME B18.2.2'],
    size: 'M10 to M64, 3/8" to 3" dia',
    schedule: 'Length to suit flange class',
    endType: 'Fully threaded',
    finish: 'Plain, zinc, PTFE, hot dip galvanized',
    applications: ['Flange joints', 'Pressure vessels', 'Valves'],
    featured: true,
  }),
  mk('fasteners-and-gaskets', 'Hex Bolts, Nuts and Washers', {
    short: 'Hexagon head bolts, hex nuts and flat washers in carbon and stainless steel.',
    description: 'General-purpose fasteners in metric and imperial threads.',
    grades: ['Class 4.8 / 8.8 / 10.9', 'SS 304 / 316'],
    standards: ['ISO 4014', 'DIN 933', 'ASME B18.2.1', 'IS 1364'],
    size: 'M6 to M64',
    schedule: 'Coarse and fine thread',
    endType: 'Hex head',
    finish: 'Plain, zinc plated, HDG',
    applications: ['Structural joints', 'Machinery', 'General assembly'],
  }),
  mk('fasteners-and-gaskets', 'Spiral Wound Gaskets', {
    short: 'Spiral wound gaskets with inner and outer rings for flanged joints.',
    description: 'Alternating layers of metal winding and filler give a gasket that seals under varying pressure and temperature.',
    grades: ['SS 316 + graphite', 'SS 304 + PTFE', 'Monel + graphite'],
    standards: ['ASME B16.20', 'API 601'],
    size: '1/2" to 48" NB',
    schedule: 'Class 150 to 2500',
    endType: 'Between raised-face flanges',
    finish: 'Colour-coded per standard',
    applications: ['Refinery flanges', 'Heat exchangers', 'Steam lines'],
  }),
  mk('fasteners-and-gaskets', 'Ring Joint Gaskets', {
    short: 'Oval and octagonal ring type joint (RTJ) gaskets, R and RX series.',
    description: 'Metal rings that seat in RTJ flange grooves for high-pressure service.',
    grades: ['Soft iron', 'Low carbon steel', 'F5', 'SS 304 / 316'],
    standards: ['ASME B16.20', 'API 6A'],
    size: 'R11 to R105, RX20 to RX91',
    schedule: 'Class 600 to 2500',
    endType: 'Ring groove',
    finish: 'Plain, zinc plated',
    applications: ['Wellheads', 'High-pressure pipelines'],
  }),

  // G. Plates, Sheets and Bars
  mk('plates-sheets-bars', 'Stainless Steel Plates and Sheets', {
    short: 'Hot and cold rolled stainless plates, sheets and coils.',
    description: 'Stainless flat products in standard and cut-to-size dimensions.',
    grades: ['304 / 304L', '316 / 316L', '321', '310S', '2205 duplex'],
    standards: ['ASTM A240', 'ASTM A480', 'EN 10088'],
    size: '1000 x 2000 mm, 1250 x 2500 mm, 1500 x 6000 mm',
    schedule: '0.5 to 100 mm thickness',
    endType: 'Cut edge',
    finish: '2B, BA, No.4, No.1, HRAP',
    applications: ['Tanks', 'Food equipment', 'Cladding', 'Fabrication'],
  }),
  mk('plates-sheets-bars', 'Carbon and Alloy Steel Plates', {
    short: 'Boiler and pressure vessel quality plates and structural plates.',
    description: 'Normalized and as-rolled plates with impact testing available on request.',
    grades: ['ASTM A516 Gr.60 / 70', 'A36', 'IS 2062 E250 / E350', 'A387 Gr.11 / 22', 'S355JR'],
    standards: ['ASTM A516', 'ASTM A36', 'IS 2062', 'EN 10025'],
    size: '1500 x 6000 mm, 2000 x 6000 mm and cut to size',
    schedule: '5 to 150 mm thickness',
    endType: 'Cut edge',
    finish: 'Black, shot blasted, primed',
    applications: ['Pressure vessels', 'Boilers', 'Structures', 'Shipbuilding'],
  }),
  mk('plates-sheets-bars', 'Round Bars and Flats', {
    short: 'Round bars and flats in carbon, alloy and stainless steel.',
    description: 'Bright, peeled and hot rolled bars for machining and fabrication.',
    grades: ['EN8', 'EN24', 'SS 304 / 316 / 410 / 17-4PH', 'C45'],
    standards: ['ASTM A276', 'ASTM A479', 'EN 10083', 'IS 2062'],
    size: '6 to 300 mm dia (round), 20 x 3 to 200 x 40 mm (flat)',
    schedule: 'Length 3 to 6 m',
    endType: 'Cut ends',
    finish: 'Hot rolled, bright, peeled, ground',
    applications: ['Shafts', 'Machined parts', 'Fabrication'],
  }),
  mk('plates-sheets-bars', 'Angles and Channels', {
    short: 'Equal angles, unequal angles and channels in mild and stainless steel.',
    description: 'Structural sections for frames and supports.',
    grades: ['IS 2062 E250', 'ASTM A36', 'SS 304 / 316'],
    standards: ['IS 808', 'ASTM A36', 'EN 10056'],
    size: 'Angles 25 x 25 to 200 x 200 mm, channels 75 to 400 mm',
    schedule: '3 to 20 mm thickness',
    endType: 'Cut to length',
    finish: 'Black, galvanized, pickled (SS)',
    applications: ['Structural frames', 'Supports', 'Platforms'],
  }),

  // H. Forgings
  mk('forgings', 'Forged Rings and Circles', {
    short: 'Ring-rolled rings and forged discs in carbon, alloy and stainless steel.',
    description: 'Seamless rolled rings and forged circles for flanges, gears, bearings and valve parts.',
    grades: ['ASTM A105', 'A182 F11 / F22 / F91', 'F304 / F316', 'EN8 / EN24'],
    standards: ['ASTM A105', 'ASTM A182', 'ASTM A336', 'EN 10222'],
    size: 'Up to 3000 mm OD (rings), up to 1000 mm dia (circles)',
    schedule: 'Thickness to drawing',
    endType: 'As forged or rough machined',
    finish: 'Forged, normalized, rough machined',
    applications: ['Flange blanks', 'Gear blanks', 'Valve bodies'],
  }),
  mk('forgings', 'Forged Shafts and Round Bars', {
    short: 'Forged shafts and round bars, stepped or plain, heat treated to order.',
    description: 'Open-die forged bars and shafts with ultrasonic testing available.',
    grades: ['EN8', 'EN19', 'EN24', 'SS 410 / 304 / 316', 'ASTM A182 F11 / F22'],
    standards: ['ASTM A182', 'ASTM A788', 'EN 10250'],
    size: '50 to 600 mm dia',
    schedule: 'Length to order',
    endType: 'As forged or machined',
    finish: 'Forged, QT, rough turned',
    applications: ['Pump shafts', 'Rollers', 'Machine parts'],
  }),
  mk('forgings', 'Custom Forged Parts', {
    short: 'Custom forged components made to your drawing.',
    description: 'We forge, heat treat and machine components to drawings, from one-off pieces to batches.',
    grades: ['Carbon steel', 'Alloy steel', 'Stainless steel', 'Duplex'],
    standards: ['ASTM A105', 'ASTM A182', 'Customer specification'],
    size: 'To drawing',
    schedule: 'To drawing',
    endType: 'As forged or fully machined',
    finish: 'Forged, heat treated, machined',
    applications: ['Valves', 'Pumps', 'Oil field equipment', 'Industrial machinery'],
  }),
  mk('forgings', 'Forged Blocks and Flat Bars', {
    short: 'Forged blocks and flat bars for tooling, dies and fabrication.',
    description: 'Open-die forged blocks, supplied in annealed or hardened and tempered condition.',
    grades: ['EN8', 'EN24', 'D2', 'H13', 'SS 304 / 316'],
    standards: ['ASTM A105', 'EN 10250'],
    size: 'Up to 800 x 800 mm',
    schedule: 'Thickness to order',
    endType: 'As forged or milled',
    finish: 'Forged, annealed, milled',
    applications: ['Tooling', 'Dies', 'Machine parts'],
  }),
]

/** Attach photos from product-images.js (by slug). */
export const products = baseProducts.map((p) => {
  if (productImages[p.slug]) return { ...p, images: productImages[p.slug], illustrative: false }
  if (illustrativeImages[p.slug]) return { ...p, images: illustrativeImages[p.slug], illustrative: true }
  return { ...p, illustrative: false }
})

export const getProduct = (category, slug) =>
  products.find((p) => p.category === category && p.slug === slug)

export const getProductsByCategory = (category) => products.filter((p) => p.category === category)

export const getFeatured = () => products.filter((p) => p.featured)

export const getRelated = (product, count = 4) => {
  const same = products.filter((p) => p.category === product.category && p.slug !== product.slug)
  const others = products.filter((p) => p.category !== product.category && p.featured)
  return [...same, ...others].slice(0, count)
}



