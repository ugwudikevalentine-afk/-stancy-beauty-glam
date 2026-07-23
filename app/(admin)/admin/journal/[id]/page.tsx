import { redirect, notFound } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import JournalForm from '@/components/admin/JournalForm'
import { validateSession } from '@/lib/actions/auth'
import { getJournalPostById } from '@/lib/actions/journal'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditJournalPage({ params }: Props) {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const { id } = await params

  const post = await getJournalPostById(id)
  if (!post) notFound()

  return (
    <AdminLayout title="Edit Journal Post">
      <JournalForm mode="edit" post={post} />
    </AdminLayout>
  )
}