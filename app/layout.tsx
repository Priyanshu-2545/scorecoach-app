import "./globals.css"
import {en} from "../lib/i18n"
export const metadata={title:en.brand}
import type { ReactNode } from 'react'
export default function Layout({children}:{children:ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
