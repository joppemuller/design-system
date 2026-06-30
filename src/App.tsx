import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppShell } from '@/layouts/AppShell'
import { OverviewPage } from '@/pages/OverviewPage'
import { TokensPage } from '@/pages/TokensPage'
import { ComponentPage } from '@/pages/ComponentPage'
import { ComponentListPage } from '@/pages/ComponentListPage'
import { TemplatePage } from '@/pages/TemplatePage'
import { PresentationPage } from '@/pages/PresentationPage'

export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/tokens" element={<TokensPage />} />
          <Route path="/components" element={<ComponentListPage />} />
          <Route path="/components/:id" element={<ComponentPage />} />
          <Route path="/templates/kids-creative-agency" element={<TemplatePage />} />
          <Route path="/templates/kids-creative-agency/presentation" element={<PresentationPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}
