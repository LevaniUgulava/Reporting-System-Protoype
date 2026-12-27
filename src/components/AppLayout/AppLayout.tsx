import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/Sidebar/Sidebar'

/** The app for the team: sidebar and page. The live report is outside of it. */
export const AppLayout = () => (
  <div className="flex min-h-screen">
    <Sidebar />
    <main className="min-w-0 flex-1">
      <Outlet />
    </main>
  </div>
)
