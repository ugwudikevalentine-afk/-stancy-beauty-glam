import { redirect } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import JournalForm from '@/components/admin/JournalForm'
import { validateSession } from '@/lib/actions/auth'

export default async function NewJournalPostPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  return (
    <AdminLayout title="Add Journal Post">
      <JournalForm mode="create" />
    </AdminLayout>
  )
}