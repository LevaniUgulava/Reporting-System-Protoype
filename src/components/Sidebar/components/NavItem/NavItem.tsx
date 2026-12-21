import { NavLink } from 'react-router-dom'
import { Badge } from '@/components/Badge/Badge'
import { Icon } from '@/components/Icon/Icon'
import type { NavItemProps } from '@/components/Sidebar/components/NavItem/types'
import { useNavItem } from '@/components/Sidebar/components/NavItem/useNavItem'

export const NavItem = (props: NavItemProps) => {
  const { item, isCollapsed } = props
  const { getLinkClassName, disabledClassName, title, ariaLabel } = useNavItem(props)

  const content = (
    <>
      <Icon name={item.icon} />
      {!isCollapsed && <span className="grow whitespace-nowrap">{item.label}</span>}
      {item.badge &&
        (isCollapsed ? (
          <span aria-hidden="true" className="absolute top-2 right-3 size-2 rounded-full bg-red" />
        ) : (
          <Badge variant="solid">{item.badge}</Badge>
        ))}
    </>
  )

  if (!item.to) {
    return (
      <span aria-disabled="true" aria-label={ariaLabel} title={title} className={disabledClassName}>
        {content}
      </span>
    )
  }

  return (
    <NavLink to={item.to} aria-label={ariaLabel} title={title} className={getLinkClassName}>
      {content}
    </NavLink>
  )
}
