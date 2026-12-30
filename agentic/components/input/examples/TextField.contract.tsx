import type { ComponentProps } from 'react'
import { TextField } from '../../../../src/TextField'

type Props = ComponentProps<typeof TextField>
type Assert<T extends true> = T
type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
type Expected = 'label' | 'type' | 'value' | 'onChange' | 'onBlur' | 'icon'
  | 'feedback' | 'rules' | 'disabled' | 'readOnly' | 'autoComplete'
  | 'name' | 'rows' | 'country' | 'onCountryChange'
export type VerifiedFieldKeys = Assert<Equal<keyof Props, Expected>>
export type VerifiedType = Assert<Equal<NonNullable<Props['type']>,
  'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'>>
export type VerifiedFeedback = Assert<Equal<NonNullable<Props['feedback']>['kind'],
  'helper' | 'error' | 'warning' | 'success' | 'loading'>>
const change = (_value: string) => {}
export const controlled = <TextField label="Name" value="" onChange={change} />
export const multiline = <TextField label="Message" value="" onChange={change} rows={3} />
export const phone = <TextField label="Phone" type="tel" country="IN" value="" onChange={change} onCountryChange={() => {}} />
export const checklist = <TextField label="Password" type="password" value="" onChange={change}
  rules={[{ label: 'At least 12 characters', passes: value => value.length >= 12 }]} />
// @ts-expect-error value is required
export const missingValue = <TextField label="Name" onChange={change} />
// @ts-expect-error onChange is required
export const missingCallback = <TextField label="Name" value="" />
// @ts-expect-error label is required
export const missingLabel = <TextField value="" onChange={change} />
// @ts-expect-error controlled value is a string
export const numericValue = <TextField label="Quantity" type="number" value={2} onChange={change} />
// @ts-expect-error unsupported input type
export const unsupportedType = <TextField label="Date" type="date" value="" onChange={change} />
// @ts-expect-error placeholder is not a wrapper prop; use label
export const unsupportedPlaceholder = <TextField label="Name" value="" onChange={change} placeholder="Full name" />
// @ts-expect-error isDisabled is not a wrapper prop; use disabled
export const unsupportedDisabled = <TextField label="Name" value="" onChange={change} isDisabled />
