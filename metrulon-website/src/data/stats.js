/**
 * Stats shown in the home page stats bar.
 * TODO: confirm every number with the client. These are placeholders, not facts.
 * @typedef {{ value: number, suffix: string, label: string }} Stat
 */

/** @type {Stat[]} */
export const stats = [
  { value: 10, suffix: '+', label: 'Years in business' }, // TODO: confirm with client
  { value: 15, suffix: '+', label: 'Countries exported to' }, // TODO: confirm with client
  { value: 200, suffix: '+', label: 'Customers served' }, // TODO: confirm with client
  { value: 40, suffix: '+', label: 'Product lines' }, // matches the catalogue size
  { value: 500, suffix: '+', label: 'Projects supplied' }, // TODO: confirm with client
  { value: 24, suffix: 'x7', label: 'Sales support' }, // TODO: confirm with client
]

export const statsArePlaceholders = true
