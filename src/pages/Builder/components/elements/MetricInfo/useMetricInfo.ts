import { useState, type ChangeEvent } from 'react'
import type { MetricInfoProps } from '@/pages/Builder/components/elements/MetricInfo/types'
import { FAMILY_LABELS, FORMAT_LABELS, GOOD_DIRECTION_LABELS, SOURCE_LABELS } from '@/pages/Builder/metricDictionary/const'
import { getMetric, getMetricSources, getMetricVersions } from '@/pages/Builder/metricDictionary/utils'

/** The metric's dictionary row. Looking at an old version changes nothing in the report. */
export const useMetricInfo = ({ metricKey, metricVersion }: MetricInfoProps) => {
  const [version, setVersion] = useState(metricVersion)
  const metric = getMetric(metricKey, version)
  const sources = getMetricSources(metricKey, metric.version).map((source) => SOURCE_LABELS[source]).join(', ')

  return {
    version: metric.version,
    versions: getMetricVersions(metricKey).map((row) => ({
      version: row.version,
      label: `Version ${row.version}${row.isCurrent ? ' (current)' : ''}`,
    })),
    description: metric.description,
    /** Meaning first, technical last, as in the metric dictionary. */
    fields: [
      { label: 'Key', value: metric.key },
      { label: 'Name', value: `${metric.nameEn} / ${metric.nameKa}` },
      { label: 'Formula', value: metric.formula },
      { label: 'Source', value: sources },
      { label: 'Attribution', value: metric.attribution ?? '—' },
      { label: 'Type', value: metric.type === 'verified' ? 'Verified' : 'Directional' },
      { label: 'Format', value: FORMAT_LABELS[metric.format] },
      { label: 'Good direction', value: GOOD_DIRECTION_LABELS[metric.goodDirection] },
      { label: 'Summable', value: metric.summable ? 'Yes' : 'No' },
      { label: 'Family', value: FAMILY_LABELS[metric.family] },
      { label: 'Changed', value: `${metric.changedBy}, ${metric.changedAt}` },
    ],
    handleVersionChange: (event: ChangeEvent<HTMLSelectElement>) => setVersion(Number(event.target.value)),
  }
}
