import { redirect } from 'next/navigation'
import { validateSession } from '@/lib/actions/auth'
import { getAllBannersAdmin } from '@/lib/actions/banners'
import AdminLayout from '@/components/admin/AdminLayout'
import BannersTable from '@/components/admin/BannersTable'

export default async function AdminBannersPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const banners = await getAllBannersAdmin()

  return (
    <AdminLayout title="Hero Banners">
      <BannersTable banners={banners} />
    </AdminLayout>
  )
}