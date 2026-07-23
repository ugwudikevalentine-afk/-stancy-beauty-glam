import { redirect } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import ProductForm from '@/components/admin/ProductForm'
import { validateSession } from '@/lib/actions/auth'

export default async function NewProductPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  return (
    <AdminLayout title="Add New Product">
      <ProductForm mode="create" />
    </AdminLayout>
  )
}