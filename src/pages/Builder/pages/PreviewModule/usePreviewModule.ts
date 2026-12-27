import { useParams } from 'react-router-dom'
import { getBuilderModulePath, ROUTES } from '@/const/routes'
import { selectActions, selectIsEdit, selectModules, selectReport } from '@/pages/Builder/store/selectors'
import { useReportBuilderStore } from '@/pages/Builder/store/useReportBuilderStore'

export const usePreviewModule = () => {
  const { moduleKey } = useParams()
  const { updateElement } = useReportBuilderStore(selectActions)

  return {
    report: useReportBuilderStore(selectReport),
    modules: useReportBuilderStore(selectModules),
    moduleKey,
    isEdit: useReportBuilderStore(selectIsEdit),
    backTo: ROUTES.builder,
    getModulePath: getBuilderModulePath,
    onElementChange: updateElement,
  }
}
