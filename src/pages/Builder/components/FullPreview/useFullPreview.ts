import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '@/const/routes'

export const useFullPreview = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  /** The step opens on the report's first page, like the client's link does. */
  useEffect(() => {
    navigate(ROUTES.builder, { replace: true })
    // Only when the step opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Every page starts at the top. */
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}
