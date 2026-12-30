import type { ComponentProps } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '../../../../src/Button'

type Props = ComponentProps<typeof Button>
type ExpectedProps =
  | 'label' | 'icon' | 'iconOnly'
  | 'autoFocus' | 'type' | 'size' | 'variant'
  | 'onPress' | 'isDisabled' | 'isPending'
type Assert<T extends true> = T
type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
export type VerifiedButtonPropKeys = Assert<Equal<keyof Props, ExpectedProps>>

export const reviewedSizes = ['sm', 'md', 'lg'] as const satisfies readonly NonNullable<Props['size']>[]
export const reviewedVariants = ['primary', 'secondary', 'tertiary', 'outline', 'ghost', 'danger', 'danger-soft'] as const satisfies readonly NonNullable<Props['variant']>[]

export const actualAction = <Button label="Add" variant="primary" size="md" onPress={() => {}} />
export const iconAction = <Button label="Add" icon={Plus} iconOnly size="lg" />
export const submitAction = <Button label="Save" type="submit" isPending={false} />
// @ts-expect-error iconOnly=true requires the icon in the BLUI union
export const invalidIconOnly = <Button label="Add" iconOnly />
// @ts-expect-error label is required
export const invalidMissingLabel = <Button variant="primary" />
// @ts-expect-error loading is not a BLUI Button prop; use isPending
export const invalidLoadingProp = <Button label="Save" loading />
// @ts-expect-error disabled is not a BLUI Button prop; use isDisabled
export const invalidDisabledProp = <Button label="Save" disabled />
// @ts-expect-error onClick is not exposed; use onPress
export const invalidOnClick = <Button label="Save" onClick={() => {}} />
// @ts-expect-error href is not exposed; use a semantic link for navigation
export const invalidHref = <Button label="Go" href="/settings" />
// @ts-expect-error arbitrary children is not part of the wrapper API
export const invalidChildren = <Button label="Save">unexpected children</Button>
