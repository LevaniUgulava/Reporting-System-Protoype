import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/AppLayout/AppLayout'
import { ROUTES } from '@/const/routes'
import { Builder } from '@/pages/Builder/Builder'
import { LiveReport } from '@/pages/Builder/pages/LiveReport/LiveReport'
import { LiveReportLanding } from '@/pages/Builder/pages/LiveReportLanding/LiveReportLanding'
import { LiveReportModule } from '@/pages/Builder/pages/LiveReportModule/LiveReportModule'
import { PreviewLanding } from '@/pages/Builder/pages/PreviewLanding/PreviewLanding'
import { PreviewModule } from '@/pages/Builder/pages/PreviewModule/PreviewModule'

const App = () => (
  <Routes>
    {[ROUTES.liveReport, ROUTES.snapshot].map((path) => (
      <Route key={path} path={path} element={<LiveReport />}>
        <Route index element={<LiveReportLanding />} />
        <Route path={ROUTES.liveReportModule} element={<LiveReportModule />} />
      </Route>
    ))}
    <Route element={<AppLayout />}>
      <Route path="/" element={<Navigate to={ROUTES.builder} replace />} />
      <Route path={ROUTES.builder} element={<Builder />}>
        <Route index element={<PreviewLanding />} />
        <Route path={ROUTES.builderModule} element={<PreviewModule />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.builder} replace />} />
    </Route>
  </Routes>
)

export default App
