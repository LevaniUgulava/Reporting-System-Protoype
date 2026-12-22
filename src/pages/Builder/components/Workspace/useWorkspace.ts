import { useElementOrder } from '@/pages/Builder/components/Workspace/hooks/useElementOrder'
import { useElementPicker } from '@/pages/Builder/components/Workspace/hooks/useElementPicker'
import { useModuleOrder } from '@/pages/Builder/components/Workspace/hooks/useModuleOrder'
import { useModulePicker } from '@/pages/Builder/components/Workspace/hooks/useModulePicker'

/** Left column of the template step. Each part has its own hook in `hooks/`. */
export const useWorkspace = () => ({
  picker: useModulePicker(),
  moduleOrder: useModuleOrder(),
  elementPicker: useElementPicker(),
  elementOrder: useElementOrder(),
})
