import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import IndustryPage from './pages/IndustryPage'
import About from './pages/About'
import Contact from './pages/Contact'
import Insights from './pages/Insights'
import InsightArticle from './pages/InsightArticle'
import { PrivacyPolicy, Terms } from './pages/LegalPage'
import NotFound from './pages/NotFound'
import { INDUSTRIES } from './content/industries'
import { INSIGHTS } from './content/insights'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        {INDUSTRIES.map((i) => (
          <Route key={i.slug} path={`services/${i.slug}`} element={<IndustryPage industry={i} />} />
        ))}
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="insights" element={<Insights />} />
        {INSIGHTS.map((a) => (
          <Route key={a.slug} path={`insights/${a.slug}`} element={<InsightArticle insight={a} />} />
        ))}
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
