import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon/Icon'
import { NAV_LINK } from '@/pages/Builder/pages/PreviewModule/const'
import { ElementRenderer } from '@/pages/Builder/components/elements/ElementRenderer/ElementRenderer'
import { usePreviewModule } from '@/pages/Builder/pages/PreviewModule/usePreviewModule'

/** A single module of the hosted report: its chosen elements, drawn through the element mapper. */
export const PreviewModule = () => {
  const { module, isEdit, updateElement, reportTitle, clientMark, backTo, previous, next } = usePreviewModule()

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 @2xl:gap-5">
      <header className="flex items-center justify-between gap-2.5">
        <Link to={backTo} className={NAV_LINK}>
          <Icon name="chevronLeft" size={18} />
          {reportTitle}
        </Link>
        <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-lg bg-black text-xs font-black text-white">
          {clientMark}
        </span>
      </header>

      {!module ? (
        <div className="flex flex-col gap-1 rounded-[20px] border-2 border-dashed border-gray-300 p-[18px] text-center">
          <span className="text-[15px] font-extrabold text-black">This module is not in the report</span>
          <span className="text-[13px] text-gray-700">Add it in the workspace first.</span>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-bold text-gray-600">{String(module.position).padStart(2, '0')}</span>
            <h1 className="m-0 text-[28px] leading-[1.15] font-black text-black @2xl:text-[40px]">{module.name}</h1>
            <span className="text-sm text-gray-700">{module.question}</span>
          </div>
          {module.elements.length === 0 ? (
            <span className="text-sm text-gray-600">No elements chosen for this module.</span>
          ) : (
            module.elements.map(({ element, content }) => (
              <ElementRenderer
                key={element.key}
                element={element}
                content={content}
                isEdit={isEdit}
                onChange={(next, field) => updateElement(module.key, element.key, next, field)}
              />
            ))
          )}
          <nav aria-label="Modules" className="flex justify-between gap-2 border-t border-border pt-4">
            {previous ? (
              <Link to={previous.to} className={NAV_LINK}>
                <Icon name="chevronLeft" size={18} />
                {String(previous.position).padStart(2, '0')} {previous.name}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={next.to} className={NAV_LINK}>
                {String(next.position).padStart(2, '0')} {next.name}
                <Icon name="chevronRight" size={18} />
              </Link>
            )}
          </nav>
        </>
      )}
    </div>
  )
}
