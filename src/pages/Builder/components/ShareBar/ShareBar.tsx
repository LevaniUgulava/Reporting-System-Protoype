import { CameraIcon, ChevronDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Switch } from '@/components/ui/switch'
import { useShareBar } from '@/pages/Builder/components/ShareBar/useShareBar'
import { ShareLink } from '@/pages/Builder/components/ShareLink/ShareLink'

/** One slim line above the report: the draft/published switch, the live link and the newest snapshot. */
export const ShareBar = () => {
  const { title, isPublished, livePath, latestSnapshot, olderSnapshots, changeStatus, createSnapshot } = useShareBar()

  return (
    <section
      aria-label="Status and links"
      className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-border bg-white px-3 py-1.5"
    >
      <label className="flex h-8 shrink-0 cursor-pointer items-center gap-2 text-[13px] font-bold text-ink">
        <Switch checked={isPublished} onCheckedChange={changeStatus} aria-label="Published" />
        {isPublished ? 'Published' : 'Draft'}
      </label>

      {isPublished ? (
        <>
          <ShareLink kind="live" label="Live" path={livePath} title={title} />
          <div className="flex min-w-0 items-center">
            {latestSnapshot && (
              <ShareLink
                key={latestSnapshot.id}
                kind="snapshot"
                label="Snapshot"
                path={latestSnapshot.path}
                title={latestSnapshot.title}
              />
            )}
            {olderSnapshots.length > 0 && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="gap-0.5"
                    aria-label={`${olderSnapshots.length} older snapshots`}
                    title="Older snapshots"
                  >
                    +{olderSnapshots.length}
                    <ChevronDownIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" className="max-h-80 w-auto max-w-[calc(100vw-2rem)] overflow-y-auto px-3 py-2">
                  <ul aria-label="Older snapshots" className="m-0 flex list-none flex-col p-0">
                    {olderSnapshots.map((snapshot) => (
                      <li key={snapshot.id}>
                        <ShareLink label={snapshot.createdAt} path={snapshot.path} title={snapshot.title} />
                      </li>
                    ))}
                  </ul>
                </PopoverContent>
              </Popover>
            )}
            <Button type="button" variant="outline" size="sm" className="ml-1" aria-label="Create snapshot" title="Create snapshot" onClick={createSnapshot}>
              <CameraIcon />
              {latestSnapshot ? 'New' : 'Create snapshot'}
            </Button>
          </div>
        </>
      ) : (
        <span className="text-[13px] text-muted-foreground">Only the team can see this report. Turn it on to get the links.</span>
      )}
    </section>
  )
}
