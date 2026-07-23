import { redirect } from 'next/navigation'
import { validateSession } from '@/lib/actions/auth'
import { getAllJournalPostsAdmin } from '@/lib/actions/journal'
import AdminLayout from '@/components/admin/AdminLayout'
import JournalTable from '@/components/admin/JournalTable'

export default async function AdminJournalPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const posts = await getAllJournalPostsAdmin()

  return (
    <AdminLayout title="Journal">
      <JournalTable posts={posts} />
    </AdminLayout>
  )
}