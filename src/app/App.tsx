import { createBrowserRouter, createHashRouter, RouterProvider, Outlet } from 'react-router'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { Suspense, lazy, useLayoutEffect } from 'react'
import { MainNavigation } from './components/layout/MainNavigation'
import { Footer } from './components/layout/Footer'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { CmsProvider } from './context/CmsContext'
import { SeoManager } from './components/shared/SeoManager'
import { CmsPageExtras } from './components/shared/CmsPageExtras'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const PublicationsPage = lazy(() => import('./pages/PublicationsPage'))
const PublicationDetailPage = lazy(() => import('./pages/PublicationDetailPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'))
const BooksPage = lazy(() => import('./pages/BooksPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const CVPage = lazy(() => import('./pages/CVPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const DownloadsPage = lazy(() => import('./pages/DownloadsPage'))

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-[40vh]">
      <div className="w-6 h-6 border-2 border-portfolio-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function RootLayout() {
  return (
    <LanguageProvider>
      <CmsProvider>
        <SeoManager />
        <div className="min-h-screen flex flex-col bg-background text-foreground">
          <MainNavigation />
          <main className="flex-1">
          <Suspense fallback={<LoadingFallback />}>
            <Outlet />
          </Suspense>
          <CmsPageExtras />
          </main>
          <Footer />
        </div>
        <Toaster position="top-center" richColors />
      </CmsProvider>
    </LanguageProvider>
  )
}

function PersianLayout() {
  const { setLanguage } = useLanguage()
  useLayoutEffect(() => { setLanguage('fa') }, [])
  return <Outlet />
}

function EnglishLayout() {
  const { setLanguage } = useLanguage()
  useLayoutEffect(() => { setLanguage('en') }, [])
  return <Outlet />
}

const routes = [
  {
    element: <RootLayout />,
    children: [
      // English routes (default, no prefix)
      {
        element: <EnglishLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'about', element: <AboutPage /> },
          { path: 'publications', element: <PublicationsPage /> },
          { path: 'publications/:id', element: <PublicationDetailPage /> },
          { path: 'projects', element: <ProjectsPage /> },
          { path: 'projects/:id', element: <ProjectDetailPage /> },
          { path: 'books', element: <BooksPage /> },
          { path: 'blog', element: <BlogPage /> },
          { path: 'blog/:slug', element: <BlogPostPage /> },
          { path: 'cv', element: <CVPage /> },
          { path: 'contact', element: <ContactPage /> },
          { path: 'downloads', element: <DownloadsPage /> },
        ],
      },
      // Persian routes (/fa prefix)
      {
        path: 'fa',
        element: <PersianLayout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'about', element: <AboutPage /> },
          { path: 'publications', element: <PublicationsPage /> },
          { path: 'publications/:id', element: <PublicationDetailPage /> },
          { path: 'projects', element: <ProjectsPage /> },
          { path: 'projects/:id', element: <ProjectDetailPage /> },
          { path: 'books', element: <BooksPage /> },
          { path: 'blog', element: <BlogPage /> },
          { path: 'blog/:slug', element: <BlogPostPage /> },
          { path: 'cv', element: <CVPage /> },
          { path: 'contact', element: <ContactPage /> },
          { path: 'downloads', element: <DownloadsPage /> },
        ],
      },
    ],
  },
]

const router = import.meta.env.BASE_URL === '/'
  ? createBrowserRouter(routes)
  : createHashRouter(routes)

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="portfolio-theme-v3">
      <RouterProvider router={router} />
    </ThemeProvider>
  )
}
