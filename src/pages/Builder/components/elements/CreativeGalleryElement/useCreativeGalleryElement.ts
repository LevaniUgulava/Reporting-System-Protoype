import { FORMATS } from '@/pages/Builder/components/elements/CreativeGalleryElement/const'
import { GROUP_BY_LABELS } from '@/pages/Builder/components/elements/GroupBySelect/const'
import { useChartSettings } from '@/pages/Builder/components/elements/hooks/useChartSettings'
import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { formatMetricValue, sortGroups } from '@/pages/Builder/components/elements/utils'

/** One tile per creative or post, the best by the first metric first. */
export const useCreativeGalleryElement = (props: ElementProps) => {
  const { details, groupBy } = props.element
  const groups = groupBy ? sortGroups(props.data.groups, groupBy, details.at(0)?.metricKey) : []

  return {
    settings: useChartSettings(props),
    caption: groupBy ? `By ${GROUP_BY_LABELS[groupBy].toLowerCase()}` : '',
    tiles: groups.map(({ label, values, format = 'image' }) => ({
      label,
      format: FORMATS[format],
      values: details.map(({ id, metricKey, labelEn }) => ({ id, label: labelEn, value: formatMetricValue(values[metricKey], metricKey) })),
    })),
  }
}
