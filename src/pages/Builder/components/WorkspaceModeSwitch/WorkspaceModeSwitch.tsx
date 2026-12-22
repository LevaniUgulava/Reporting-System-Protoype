import { Icon } from '@/components/Icon/Icon'
import { useWorkspaceModeSwitch } from '@/pages/Builder/components/WorkspaceModeSwitch/useWorkspaceModeSwitch'

/** Step 1: Chat | Manual, which editor the workspace shows (store: `workspaceMode`). */
export const WorkspaceModeSwitch = () => {
  const { options, setMode } = useWorkspaceModeSwitch()

  return (
    <div role="group" aria-label="How to change the report" className="flex overflow-hidden rounded-full border border-border">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.isActive}
          onClick={() => setMode(option.id)}
          className={option.className}
        >
          <Icon name={option.icon} size={15} />
          {option.label}
        </button>
      ))}
    </div>
  )
}
