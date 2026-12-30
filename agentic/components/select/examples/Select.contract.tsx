import type { ComponentProps } from 'react'
import { Select, type Option } from '../../../../src/Select'

type Props = ComponentProps<typeof Select>
type Assert<T extends true> = T
type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
export type VerifiedSelectKeys = Assert<Equal<keyof Props,
  'label' | 'options' | 'value' | 'onChange' | 'searchable' | 'compact' | 'disabled'>>
export type VerifiedOptionKeys = Assert<Equal<keyof Option, 'id' | 'name' | 'prefix'>>
const options: Option[] = [{ id: 'IN', name: 'India', prefix: '+91' }]
const change = (_id: string) => {}
export const selected = <Select label="Country" options={options} value="IN" onChange={change} searchable />
export const compact = <Select label="Country calling code" options={options} value="IN" onChange={change} compact searchable />
// @ts-expect-error value required
export const missingValue = <Select label="Country" options={options} onChange={change} />
// @ts-expect-error options required
export const missingOptions = <Select label="Country" value="" onChange={change} />
// @ts-expect-error onChange required
export const missingCallback = <Select label="Country" options={options} value="" />
// @ts-expect-error no multiple selection prop
export const unsupportedMultiple = <Select label="Country" options={options} value="" onChange={change} multiple />
// @ts-expect-error isInvalid is not a wrapper prop
export const unsupportedError = <Select label="Country" options={options} value="" onChange={change} isInvalid />
// @ts-expect-error option id is required
export const invalidOption = <Select label="Country" options={[{ name: 'India' }]} value="" onChange={change} />
