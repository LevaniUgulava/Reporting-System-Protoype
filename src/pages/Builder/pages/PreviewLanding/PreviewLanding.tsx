import { ModuleLinks } from '@/pages/Builder/components/preview/ModuleLinks/ModuleLinks'
import { ReportHeader } from '@/pages/Builder/components/preview/ReportHeader/ReportHeader'
import { usePreviewLanding } from '@/pages/Builder/pages/PreviewLanding/usePreviewLanding'

/** The report's landing page: company info, then the numbered list of modules. */
export const PreviewLanding = () => {
  const { cover, language, setLanguage, moduleLinks, isEdit } = usePreviewLanding()

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 @2xl:gap-8">
      <ReportHeader
        clientMark={cover.clientMark}
        title={cover.title}
        comparison={cover.comparison}
        dataSource={cover.dataSource}
        language={language}
        onLanguageChange={setLanguage}
      />
      {isEdit && (
        <p className="m-0 rounded-xl border border-red-tint-2 bg-red-tint px-3.5 py-2.5 text-[13px] font-semibold text-red-dark">
          Editing: open a module below to edit its elements.
        </p>
      )}
      <ModuleLinks items={moduleLinks} />
    </div>
  )
}
