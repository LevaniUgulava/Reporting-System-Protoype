import { useElementOrder } from '@/pages/Builder/components/ManualEditor/hooks/useElementOrder'
import { useElementPicker } from '@/pages/Builder/components/ManualEditor/hooks/useElementPicker'
import { useModuleOrder } from '@/pages/Builder/components/ManualEditor/hooks/useModuleOrder'
import { useModulePicker } from '@/pages/Builder/components/ManualEditor/hooks/useModulePicker'

/** Manual mode: each part has its own hook in `hooks/`. */
export const useManualEditor = () => ({
  picker: useModulePicker(),
  moduleOrder: useModuleOrder(),
  elementPicker: useElementPicker(),
  elementOrder: useElementOrder(),
})
