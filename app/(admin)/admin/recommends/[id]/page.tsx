import { redirect, notFound } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import RecommendsForm from '@/components/admin/RecommendsForm'
import { validateSession } from '@/lib/actions/auth'
import { getRecommendById } from '@/lib/actions/recommends'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditRecommendPage({ params }: Props) {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const { id } = await params
  const recommend = await getRecommendById(id)
  if (!recommend) notFound()

  return (
    <AdminLayout title="Edit Recommendation">
      <RecommendsForm mode="edit" recommend={recommend} />
    </AdminLayout>
  )
}