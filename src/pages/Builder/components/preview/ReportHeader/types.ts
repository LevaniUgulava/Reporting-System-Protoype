export type Language = 'en' | 'ka'

export interface ReportHeaderProps {
  clientMark: string
  title: string
  comparison: string
  dataSource: string
  language: Language
  onLanguageChange: (language: Language) => void
}
