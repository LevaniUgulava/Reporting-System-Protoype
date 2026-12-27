import { ModuleLinks } from '@/pages/Builder/components/preview/ModuleLinks/ModuleLinks'
import { ReportHeader } from '@/pages/Builder/components/preview/ReportHeader/ReportHeader'
import type { ReportLandingProps } from '@/pages/Builder/components/preview/ReportLanding/types'
import { useReportLanding } from '@/pages/Builder/components/preview/ReportLanding/useReportLanding'

/** The report's landing page: company info, then the numbered list of modules. The same in the preview and in the live report. */
export const ReportLanding = (props: ReportLandingProps) => {
  const { cover, language, setLanguage, moduleLinks } = useReportLanding(props)

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 @2xl:gap-8">
      <ReportHeader
        clientMark={cover.clientMark}
        title={cover.title}
        comparison={cover.comparison}
        dataSource={cover.dataSource}
        filterText={cover.filterText}
        language={language}
        onLanguageChange={setLanguage}
      />
      {props.isEdit && (
        <p className="m-0 rounded-xl border border-red-tint-2 bg-red-tint px-3.5 py-2.5 text-[13px] font-semibold text-red-dark">
          Editing: open a module below to edit its elements.
        </p>
      )}
      <ModuleLinks items={moduleLinks} />
    </div>
  )
}
