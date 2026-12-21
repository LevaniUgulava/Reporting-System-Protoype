import { IconButton } from '@/components/IconButton/IconButton'
import { NavItem } from '@/components/Sidebar/components/NavItem/NavItem'
import { UserCard } from '@/components/Sidebar/components/UserCard/UserCard'
import { useSidebar } from '@/components/Sidebar/useSidebar'
import { cn } from '@/utils/cn'

export const Sidebar = () => {
  const { navItems, user, isCollapsed, toggleCollapsed } = useSidebar()

  return (
    <aside
      className={cn(
        'sticky top-0 flex h-screen shrink-0 flex-col gap-6 overflow-x-hidden overflow-y-auto border-r border-border bg-white pt-6 pb-5 transition-[width] duration-200 ease-out',
        isCollapsed ? 'w-[76px] px-3' : 'w-66 px-4',
      )}
    >
      <div className={cn('flex items-start gap-2', isCollapsed ? 'flex-col items-center' : 'justify-between px-2')}>
        {isCollapsed ? (
          <span
            aria-label="Redberry Reporting System"
            className="flex size-10 items-center justify-center rounded-xl bg-red text-lg font-black text-white"
          >
            R
          </span>
        ) : (
          <div className="flex flex-col gap-2">
            <span className="text-[26px] leading-none font-black tracking-[-0.03em] text-red">Redberry</span>
            <span className="font-mono text-xs font-bold tracking-[0.18em] whitespace-nowrap text-gray-600 uppercase">
              Reporting System
            </span>
          </div>
        )}
        <IconButton
          icon={isCollapsed ? 'panelOpen' : 'panelClose'}
          label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!isCollapsed}
          variant="plain"
          size={36}
          onClick={toggleCollapsed}
        />
      </div>

      <nav aria-label="Main" className="flex grow flex-col gap-1">
        {navItems.map((item) => (
          <NavItem key={item.label} item={item} isCollapsed={isCollapsed} />
        ))}
      </nav>

      <UserCard user={user} isCollapsed={isCollapsed} />
    </aside>
  )
}
