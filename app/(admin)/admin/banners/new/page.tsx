import { redirect } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import BannerForm from '@/components/admin/BannerForm'
import { validateSession } from '@/lib/actions/auth'

export default async function NewBannerPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  return (
    <AdminLayout title="Add Banner">
      <BannerForm mode="create" />
    </AdminLayout>
  )
}