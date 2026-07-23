import type { Metadata } from 'next'
import SectionHeader from '@/components/ui/SectionHeader'
import StancyEditSection from '@/components/sections/StancyEditSection'
import { getStancyEdit } from '@/lib/actions/edit'

export const metadata: Metadata = {
  title: 'The STANCY Edit',
  description: 'Seasonal curated collections from STANCY.',
}

export const revalidate = 60

export default async function StancyEditPage() {
  const edits = await getStancyEdit()

  return (
    <div className="pt-20">
      <StancyEditSection edits={edits} />
    </div>
  )
}