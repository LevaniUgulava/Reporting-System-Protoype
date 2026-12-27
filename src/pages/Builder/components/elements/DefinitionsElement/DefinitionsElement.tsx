import { Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useDefinitionsElement } from '@/pages/Builder/components/elements/DefinitionsElement/useDefinitionsElement'
import { EditDetailPopover } from '@/pages/Builder/components/elements/EditDetailPopover/EditDetailPopover'
import { MoreButton } from '@/pages/Builder/components/elements/MoreButton/MoreButton'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** What each metric means and where it comes from, read from the metric dictionary. It has no numbers. */
export const DefinitionsElement = (props: ElementProps) => {
  const { isEdit = false } = props
  const { rows, toggle, addRow, popover } = useDefinitionsElement(props)

  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-hidden rounded-lg border">
        <Table className="text-[13px]">
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead scope="col" className="w-1/3 text-xs text-muted-foreground">
                Metric
              </TableHead>
              <TableHead scope="col" className="text-xs text-muted-foreground">
                What it means
              </TableHead>
              {isEdit && <TableCell className="w-9 p-1" />}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableHead scope="row" className="py-2 align-top font-semibold whitespace-normal">
                  {row.name}
                  {row.isDirectional && (
                    <Badge variant="outline" className="mt-1 block w-fit">
                      Estimate
                    </Badge>
                  )}
                </TableHead>
                <TableCell className="align-top whitespace-normal">
                  <p className="m-0">{row.description}</p>
                  <p className="m-0 mt-1 text-xs text-muted-foreground">
                    {row.formula}. Source: {row.sources}
                    {row.attribution && ` (${row.attribution})`}.
                  </p>
                </TableCell>
                {isEdit && (
                  <TableCell className="w-9 p-1 align-top">
                    <MoreButton
                      label={`Edit row: ${row.name}`}
                      isOpen={row.isEditing}
                      onClick={(event) => toggle(row.id, event.currentTarget)}
                    />
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {rows.length === 0 && <span className="text-[13px] text-muted-foreground">No metrics chosen.</span>}
      {isEdit && (
        <Button type="button" variant="outline" onClick={addRow} className="border-dashed border-input shadow-none">
          <Plus />
          Add metric
        </Button>
      )}
      {popover && <EditDetailPopover key={popover.detail.id} noun="row" needsData={false} {...popover} />}
    </div>
  )
}
