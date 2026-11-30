
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-3 text-muted-foreground">
        Halaman yang kamu cari tidak ditemukan.
      </p>

      <Link
        to="/"
        className="mt-6 text-primary underline underline-offset-4"
      >
        Kembali ke Home
      </Link>
    </main>
  )
}
