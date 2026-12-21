export const ROUTES = {
  builder: '/builder',
  /** Relative to `builder`: one module's preview page. */
  builderModule: 'modules/:moduleKey',
} as const

export const getBuilderModulePath = (moduleKey: string) => `${ROUTES.builder}/modules/${moduleKey}`
