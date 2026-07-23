import { redirect } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import StoryForm from '@/components/admin/StoryForm'
import { validateSession } from '@/lib/actions/auth'

export default async function NewStoryPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  return (
    <AdminLayout title="Add Customer Story">
      <StoryForm mode="create" />
    </AdminLayout>
  )
}