import { redirect, notFound } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import BannerForm from '@/components/admin/BannerForm'
import { validateSession } from '@/lib/actions/auth'
import { getBannerById } from '@/lib/actions/banners'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditBannerPage({ params }: Props) {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const { id } = await params
  const banner = await getBannerById(id)
  if (!banner) notFound()

  return (
    <AdminLayout title="Edit Banner">
      <BannerForm mode="edit" banner={banner} />
    </AdminLayout>
  )
}