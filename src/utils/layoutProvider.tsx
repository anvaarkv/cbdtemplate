import { createContext, useContext, useEffect, useState } from 'react'
import { themeConfig } from './themeConfig'
interface LayoutContextType {
  layout: string
  changeLayout: (newLayout: string) => void
  dir: string
  changeDir: (newDir: string) => void
  contrast: string
  changeContrast: (newContrast: string) => void
  preset: string
  changePreset: (newPreset: string) => void
  theme: string
  changeTheme: (newTheme: 'light' | 'dark') => void
  stretch: boolean
  toggleStretch: () => void
  resetTheme: () => void
  isDark: boolean
  isRtl: boolean
}
const LayoutContext = createContext<LayoutContextType | undefined>(undefined)

export const LayoutProvider = ({ children }: { children: React.ReactNode }) => {
  const [dir, setDir] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('dir') || themeConfig.dir
    } else {
      return themeConfig.dir
    }
  })
  const [contrast, setContrast] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('contrast') || themeConfig.contrast
    } else {
      return themeConfig.contrast
    }
  })
  const [layout, setLayout] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('layout') || themeConfig.layout
    } else {
      return themeConfig.layout
    }
  })
  const [preset, setPreset] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('preset') || themeConfig.preset
    } else {
      return themeConfig.preset
    }
  })
  const [stretch, setStretch] = useState<boolean>(localStorage.getItem('stretch') === 'true' || false)
  const [theme, setTheme] = useState<string>(localStorage.getItem('theme') === 'dark' ? 'dark' : themeConfig.theme)
  const changeDir = (newDir: string) => {
    setDir(newDir)
    localStorage.setItem('dir', newDir)
  }

  const changeLayout = (newLayout: string) => {
    setLayout(newLayout)
    localStorage.setItem('layout', newLayout)
  }
  const changeContrast = (newContrast: string) => {
    setContrast(newContrast)
    localStorage.setItem('contrast', newContrast)
  }

  const changePreset = (newPreset: string) => {
    setPreset(newPreset)
    localStorage.setItem('preset', newPreset)
  }
  const changeTheme = (newTheme: string) => {
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }
  const isRtl = dir == 'rtl'

  const isDark = theme == 'dark'

  const resetTheme = () => {
    setTheme(themeConfig.theme)
    localStorage.setItem('theme', themeConfig.theme)
    setContrast(themeConfig.contrast)
    localStorage.setItem('contrast', themeConfig.contrast)
    setPreset(themeConfig.preset)
    localStorage.setItem('preset', themeConfig.preset)
    setLayout(themeConfig.layout)
    localStorage.setItem('layout', themeConfig.layout)
    setDir(themeConfig.dir)
    localStorage.setItem('dir', themeConfig.dir)
  }
  useEffect(() => {
    document.documentElement.dir = dir
    theme === 'dark' ? document.body.classList.add('dark') : document.body.classList.remove('dark')
    document.documentElement.style.setProperty('--primary-color', preset)
  }, [dir, theme, preset])

  return <LayoutContext.Provider value={{ isDark, isRtl, layout, changeLayout, dir, changeDir, changeContrast, contrast, preset, changePreset, theme, changeTheme, stretch, toggleStretch: () => setStretch(!stretch), resetTheme }}>{children}</LayoutContext.Provider>
}

export const useLayout = () => {
  const context = useContext(LayoutContext)
  if (!context) {
    throw new Error('useLayout must be used within a LayoutProvider')
  }
  return context
}
