import { BuilderLayout } from '@/pages/Builder/components/BuilderLayout/BuilderLayout'
import { ReportBuilderProvider } from '@/pages/Builder/components/ReportBuilderProvider/ReportBuilderProvider'

/** Report builder route: shared report state around the builder layout. */
export const Builder = () => (
  <ReportBuilderProvider>
    <BuilderLayout />
  </ReportBuilderProvider>
)
