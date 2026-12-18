/** The tumor measurements. Each of the 10 characteristics is given as mean, SE and worst. */

export interface Feature {
  name: string // the name the API expects, for example radius_mean
  label: string // the label shown on the form
  example: string
  mustBePositive: boolean
}

export interface FeatureGroup {
  title: string
  description: string
  features: Feature[]
}

const CHARACTERISTICS = [
  ['radius', 'Radius'],
  ['texture', 'Texture'],
  ['perimeter', 'Perimeter'],
  ['area', 'Area'],
  ['smoothness', 'Smoothness'],
  ['compactness', 'Compactness'],
  ['concavity', 'Concavity'],
  ['concave_points', 'Concave Points'],
  ['symmetry', 'Symmetry'],
  ['fractal_dimension', 'Fractal Dimension'],
]

// Same rule as the API: sizes must be above 0, the other values can be 0
const SIZES = ['radius', 'texture', 'perimeter', 'area']

function buildGroup(
  suffix: string,
  labelSuffix: string,
  description: string,
  examples: string[],
): FeatureGroup {
  return {
    title: `${labelSuffix} values`,
    description,
    features: CHARACTERISTICS.map(([key, label], index) => ({
      name: `${key}_${suffix}`,
      label: `${label} ${labelSuffix}`,
      example: examples[index],
      mustBePositive: suffix !== 'se' && SIZES.includes(key),
    })),
  }
}

/** Quick Input, with the example values of the dashboard design. */
export const QUICK_GROUPS = [
  buildGroup('mean', 'Mean', 'Average over the cell nuclei in the image', [
    '14.32',
    '19.25',
    '92.41',
    '642.0',
    '0.10',
    '0.12',
    '0.08',
    '0.05',
    '0.18',
    '0.06',
  ]),
]

/** Return what is wrong with a typed value, or null if it is fine. */
export function validate(feature: Feature, text: string): string | null {
  if (text.trim() === '') return 'Required'
  const value = Number(text)
  if (!Number.isFinite(value)) return 'Enter a number'
  if (feature.mustBePositive && value <= 0) return 'Must be above 0'
  if (value < 0) return 'Cannot be negative'
  return null
}

/** Advanced input: all 30 measurements. The examples are the first patient of the dataset. */
export const ADVANCED_GROUPS = [
  buildGroup('mean', 'Mean', 'Average over the cell nuclei in the image', [
    '17.99',
    '10.38',
    '122.8',
    '1001',
    '0.1184',
    '0.2776',
    '0.3001',
    '0.1471',
    '0.2419',
    '0.07871',
  ]),
  buildGroup('se', 'SE', 'Standard error: how much the cells vary around the average', [
    '1.095',
    '0.9053',
    '8.589',
    '153.4',
    '0.006399',
    '0.04904',
    '0.05373',
    '0.01587',
    '0.03003',
    '0.006193',
  ]),
  buildGroup('worst', 'Worst', 'Average of the three most abnormal cells', [
    '25.38',
    '17.33',
    '184.6',
    '2019',
    '0.1622',
    '0.6656',
    '0.7119',
    '0.2654',
    '0.4601',
    '0.1189',
  ]),
]
