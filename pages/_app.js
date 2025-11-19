import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import '../styles/globals.css'
import defaultMessages from '../locales/ru.json'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter'
})

export default function App({ Component, pageProps }) {
  const messages = pageProps.messages || defaultMessages
  
  return (
    <NextIntlClientProvider 
      messages={messages}
      locale="ru"
    >
      <div className={`${inter.variable} ${inter.className}`}>
        <Component {...pageProps} />
      </div>
    </NextIntlClientProvider>
  )
}

