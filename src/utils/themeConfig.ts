type ThemeConfig = {
  layout: 'vertical' | 'hovered' | 'horizontal'
  dir: 'ltr' | 'rtl'
  contrast: 'low' | 'high'
  preset: string
  theme: 'light' | 'dark'
  stretch: boolean
}

export const themeConfig: ThemeConfig = {
  layout: 'vertical',
  dir: 'ltr',
  contrast: 'low',
  preset: '44 123 229',
  theme: 'light',
  stretch: false
}
