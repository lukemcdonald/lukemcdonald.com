import type * as tokens from '@/components/Typography/Typography.tokens'
import type { HTMLAttributes } from 'astro/types'

type ColorKey = keyof typeof tokens.colors
type SizeKey = keyof typeof tokens.sizes
type WeightKey = keyof typeof tokens.weights
type WrapKey = keyof typeof tokens.wraps

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
type TextTag = 'div' | 'em' | 'label' | 'p' | 'small' | 'span' | 'strong'
export type TypographyTag = HeadingTag | TextTag
export type TypographyProps<Tag extends TypographyTag> = HTMLAttributes<Tag> & {
  as?: Tag
  color?: ColorKey
  size?: SizeKey
  weight?: WeightKey
  wrap?: WrapKey
}

export type HeadingProps = TypographyProps<HeadingTag>
export type TextProps = TypographyProps<TextTag>
