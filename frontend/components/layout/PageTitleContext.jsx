'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const PageTitleContext = createContext({
  title: '',
  setTitle: () => {},
})

export function PageTitleProvider({ children }) {
  const [title, setTitle] = useState('')
  return (
    <PageTitleContext.Provider value={{ title, setTitle }}>
      {children}
    </PageTitleContext.Provider>
  )
}

// Hook utilisé par TopBar pour lire le titre courant
export function usePageTitleValue() {
  return useContext(PageTitleContext).title
}

// Hook utilisé par chaque page pour définir son titre.
// Statique : usePageTitle('Dashboard')
// Dynamique : usePageTitle(event ? event.title : 'Loading...')
export function usePageTitle(title) {
  const { setTitle } = useContext(PageTitleContext)
  useEffect(() => {
    setTitle(title)
  }, [title])
}