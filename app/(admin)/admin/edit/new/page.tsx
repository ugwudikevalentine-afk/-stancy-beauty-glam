import { redirect } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import EditForm from '@/components/admin/EditForm'
import { validateSession } from '@/lib/actions/auth'

export default async function NewEditPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  return (
    <AdminLayout title="Add Edit Collection">
      <EditForm mode="create" />
    </AdminLayout>
  )
}