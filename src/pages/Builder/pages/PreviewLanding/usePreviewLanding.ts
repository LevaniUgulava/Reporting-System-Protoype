import { getBuilderModulePath } from '@/const/routes'
import { selectIsEdit, selectModules, selectReport } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const usePreviewLanding = () => ({
  report: useReportBuilderStore(selectReport),
  modules: useReportBuilderStore(selectModules),
  isEdit: useReportBuilderStore(selectIsEdit),
  getModulePath: getBuilderModulePath,
})
