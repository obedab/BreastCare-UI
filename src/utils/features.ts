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
