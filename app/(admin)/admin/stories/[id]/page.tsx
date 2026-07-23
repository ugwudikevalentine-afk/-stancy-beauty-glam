import { redirect, notFound } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import StoryForm from '@/components/admin/StoryForm'
import { validateSession } from '@/lib/actions/auth'
import { getStoryById } from '@/lib/actions/stories'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditStoryPage({ params }: Props) {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const { id } = await params
  const story = await getStoryById(id)
  if (!story) notFound()

  return (
    <AdminLayout title="Edit Story">
      <StoryForm mode="edit" story={story} />
    </AdminLayout>
  )
}