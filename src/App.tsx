import { Navigate, Route, Routes } from 'react-router-dom'
import { Sidebar } from '@/components/Sidebar/Sidebar'
import { ROUTES } from '@/const/routes'
import { Builder } from '@/pages/Builder/Builder'
import { PreviewLanding } from '@/pages/Builder/pages/PreviewLanding/PreviewLanding'
import { PreviewModule } from '@/pages/Builder/pages/PreviewModule/PreviewModule'

const App = () => (
  <div className="flex min-h-screen">
    <Sidebar />
    <main className="min-w-0 flex-1">
      <Routes>
        <Route path="/" element={<Navigate to={ROUTES.builder} replace />} />
        <Route path={ROUTES.builder} element={<Builder />}>
          <Route index element={<PreviewLanding />} />
          <Route path={ROUTES.builderModule} element={<PreviewModule />} />
        </Route>
        <Route path="*" element={<Navigate to={ROUTES.builder} replace />} />
      </Routes>
    </main>
  </div>
)

export default App
