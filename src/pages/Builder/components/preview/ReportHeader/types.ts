export type Language = 'en' | 'ka'

export interface ReportHeaderProps {
  clientMark: string
  title: string
  comparison: string
  dataSource: string
  /** The report's filters, e.g. "Only Batumi". Empty: everything is included. */
  filterText: string
  language: Language
  onLanguageChange: (language: Language) => void
}
