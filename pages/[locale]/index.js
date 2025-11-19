import Head from 'next/head'
import { useTranslations } from 'next-intl'
import About from "../../components/About/About";
import Contacts from "../../components/Contacts/Contacts";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";

export async function getServerSideProps({ params }) {
  const locale = params.locale || 'ru'
  
  // Загружаем сообщения напрямую из JSON файла
  const messages = (await import(`../../locales/${locale}.json`)).default
  
  return {
    props: {
      messages,
      locale
    }
  }
}

export default function Home({ locale }) {
  const t = useTranslations('contacts')
  
  const title = locale === 'ru' 
    ? 'Brown Agency — Полный цикл веб-разработки'
    : 'Brown Agency — Full Cycle Web Development'
  
  const description = locale === 'ru'
    ? 'Brown Agency — команда полного цикла веб-разработки. Проектируем, создаем и запускаем цифровые продукты от идеи до продакшена.'
    : 'Brown Agency is a full-cycle web development team. We design, build, and launch digital products from idea to production.'
  
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Head>
      <Header />
      <main>
        <About />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}

