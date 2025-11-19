import createMiddleware from 'next-intl/middleware'

export default createMiddleware({
  locales: ['en', 'ru'],
  defaultLocale: 'ru',
  localePrefix: 'always'
})

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|.*\\..*).*)']
}

