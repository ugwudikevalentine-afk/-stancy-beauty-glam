import { redirect } from 'next/navigation'
import { validateSession } from '@/lib/actions/auth'
import { getAllStancyEditAdmin } from '@/lib/actions/edit'
import AdminLayout from '@/components/admin/AdminLayout'
import EditTable from '@/components/admin/EditTable'

export default async function AdminEditPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const edits = await getAllStancyEditAdmin()

  return (
    <AdminLayout title="STANCY Edit">
      <EditTable edits={edits} />
    </AdminLayout>
  )
}