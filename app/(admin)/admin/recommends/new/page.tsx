import { redirect } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import RecommendsForm from '@/components/admin/RecommendsForm'
import { validateSession } from '@/lib/actions/auth'

export default async function NewRecommendPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  return (
    <AdminLayout title="Add Recommendation">
      <RecommendsForm mode="create" />
    </AdminLayout>
  )
}