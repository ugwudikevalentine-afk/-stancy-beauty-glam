import { redirect } from 'next/navigation'
import { validateSession } from '@/lib/actions/auth'
import { getAllProductsAdmin } from '@/lib/actions/products'
import AdminLayout from '@/components/admin/AdminLayout'
import ProductsTable from '@/components/admin/ProductsTable'

export default async function AdminProductsPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const products = await getAllProductsAdmin()

  return (
    <AdminLayout title="Products">
      <ProductsTable products={products} />
    </AdminLayout>
  )
}