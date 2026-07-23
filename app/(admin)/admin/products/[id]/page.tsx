import { redirect, notFound } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import ProductForm from '@/components/admin/ProductForm'
import { validateSession } from '@/lib/actions/auth'
import { getProductById } from '@/lib/actions/products'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditProductPage({ params }: Props) {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const { id } = await params

  const product = await getProductById(id)
  if (!product) notFound()

  return (
    <AdminLayout title="Edit Product">
      <ProductForm mode="edit" product={product} />
    </AdminLayout>
  )
}