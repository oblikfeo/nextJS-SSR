import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="ru">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Brown Agency — команда полного цикла веб-разработки. Проектируем, создаем и запускаем цифровые продукты от идеи до продакшена." />
        <meta name="keywords" content="веб-разработка, frontend, backend, дизайн, цифровые продукты, веб-студия" />
        <meta name="author" content="Brown Agency" />
        <meta name="robots" content="index, follow" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://brownagency.com" />
        <meta property="og:title" content="Brown Agency — Полный цикл веб-разработки" />
        <meta property="og:description" content="Brown Agency — команда полного цикла веб-разработки. Проектируем, создаем и запускаем цифровые продукты от идеи до продакшена." />
        <meta property="og:site_name" content="Brown Agency" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Brown Agency — Полный цикл веб-разработки" />
        <meta name="twitter:description" content="Brown Agency — команда полного цикла веб-разработки. Проектируем, создаем и запускаем цифровые продукты от идеи до продакшена." />
        
        <link rel="canonical" href="https://brownagency.com" />
        
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme') || 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

