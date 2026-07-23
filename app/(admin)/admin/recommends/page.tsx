import { redirect } from 'next/navigation'
import { validateSession } from '@/lib/actions/auth'
import { getAllRecommendsAdmin } from '@/lib/actions/recommends'
import AdminLayout from '@/components/admin/AdminLayout'
import RecommendsTable from '@/components/admin/RecommendsTable'

export default async function AdminRecommendsPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const recommends = await getAllRecommendsAdmin()

  return (
    <AdminLayout title="STANCY Recommends">
      <RecommendsTable recommends={recommends} />
    </AdminLayout>
  )
}