import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { ChartFrame } from '@/pages/Builder/components/elements/ChartFrame/ChartFrame'
import { GALLERY_SPLITS } from '@/pages/Builder/components/elements/CreativeGalleryElement/const'
import { useCreativeGalleryElement } from '@/pages/Builder/components/elements/CreativeGalleryElement/useCreativeGalleryElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** Creatives or posts with their key numbers. An icon stands in for the picture until the backend stores previews. */
export const CreativeGalleryElement = (props: ElementProps) => {
  const { tiles, caption, settings } = useCreativeGalleryElement(props)

  return (
    <ChartFrame
      caption={caption}
      isEmpty={tiles.length === 0}
      isEdit={props.isEdit ?? false}
      settings={settings}
      groupByOptions={GALLERY_SPLITS}
      metrics="many"
    >
      <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 @2xl:grid-cols-3">
        {tiles.map(({ label, format, values }) => (
          <li key={label} className="min-w-0">
            <Card className="h-full gap-0 overflow-hidden py-0 shadow-none">
              <div className="relative flex aspect-[4/3] items-center justify-center bg-muted text-muted-foreground">
                <format.Icon aria-hidden="true" className="size-8" />
                <Badge variant="secondary" className="absolute top-2 left-2 bg-card">
                  {format.label}
                </Badge>
              </div>
              <div className="flex flex-col gap-1.5 p-3">
                <h3 className="text-[13px] leading-snug font-bold wrap-anywhere">{label}</h3>
                <dl className="m-0 flex flex-col gap-0.5 text-xs">
                  {values.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <dt className="text-muted-foreground">{item.label}</dt>
                      <dd className="m-0 text-right font-semibold tabular-nums">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </ChartFrame>
  )
}
