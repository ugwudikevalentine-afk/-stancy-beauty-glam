import { redirect } from 'next/navigation'
import { validateSession } from '@/lib/actions/auth'
import { getAllStoriesAdmin } from '@/lib/actions/stories'
import AdminLayout from '@/components/admin/AdminLayout'
import StoriesTable from '@/components/admin/StoriesTable'

export default async function AdminStoriesPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const stories = await getAllStoriesAdmin()

  return (
    <AdminLayout title="Customer Stories">
      <StoriesTable stories={stories} />
    </AdminLayout>
  )
}