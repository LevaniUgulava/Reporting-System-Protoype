import { Outlet } from 'react-router-dom'
import { useLiveReport } from '@/pages/Builder/pages/LiveReport/useLiveReport'

/** The live report or one of its snapshots at its own link, as the client sees it: the full page, read-only, without the builder. */
export const LiveReport = () => {
  const { context } = useLiveReport()

  return (
    <main className="@container min-h-screen bg-gray-50">
      <div className="px-4 pt-4 pb-10 @2xl:px-6 @2xl:pt-10 @2xl:pb-16">
        {context ? (
          <Outlet context={context} />
        ) : (
          <div className="mx-auto flex max-w-md flex-col gap-1 pt-24 text-center">
            <h1 className="m-0 text-2xl font-black text-black">This report is not available</h1>
            <p className="m-0 text-sm text-gray-700">Check the link, or ask the Redberry team for a new one.</p>
          </div>
        )}
      </div>
    </main>
  )
}
