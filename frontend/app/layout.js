import './globals.css'

export const metadata = {
  title: 'PickMyGift',
}

export default function RootLayout({ children, modal }) {
  return (
    <html lang="en">
      <body>
        {children}
        {modal}
      </body>
    </html>
  )
}