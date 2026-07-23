import { redirect, notFound } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import EditForm from '@/components/admin/EditForm'
import { validateSession } from '@/lib/actions/auth'
import { getStancyEditById } from '@/lib/actions/edit'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditStancyEditPage({ params }: Props) {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const { id } = await params
  const edit = await getStancyEditById(id)
  if (!edit) notFound()

  return (
    <AdminLayout title="Edit Collection">
      <EditForm mode="edit" edit={edit} />
    </AdminLayout>
  )
}