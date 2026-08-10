import { useState } from 'react'
import { Shell } from './components/Shell'
import type { PageId } from './data/mock'
import { OverviewPage } from './pages/Overview'
import { ProductsPage } from './pages/Products'
import { ProductWorkspacePage } from './pages/ProductWorkspace'
import { ObservatoryPage } from './pages/Observatory'
import { ExperimentsPage } from './pages/Experiments'
import { ProtocolPage } from './pages/Protocol'
import { SourcesPage } from './pages/Sources'

function App() {
  const [page, setPage] = useState<PageId>('overview')

  return (
    <Shell page={page} onNavigate={setPage}>
      {page === 'overview' && <OverviewPage onNavigate={setPage} />}
      {page === 'products' && <ProductsPage onNavigate={setPage} />}
      {page === 'product' && <ProductWorkspacePage onNavigate={setPage} />}
      {page === 'observatory' && <ObservatoryPage />}
      {page === 'experiments' && <ExperimentsPage />}
      {page === 'protocol' && <ProtocolPage />}
      {page === 'sources' && <SourcesPage />}
    </Shell>
  )
}

export default App
