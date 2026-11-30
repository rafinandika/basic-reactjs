# React Starter — Shared Components

Paket komponen reusable untuk project React + TypeScript + Vite + Tailwind CSS v4 + shadcn/ui (Base UI / Nova).

## Isi

- `PageHeader`: judul, deskripsi, dan area action.
- `DataTable<T>`: tabel generik dengan definisi kolom bertipe.
- `SearchInput`: input pencarian terkontrol dengan tombol clear.
- `Pagination`: navigasi halaman sederhana.
- `ConfirmDialog`: dialog konfirmasi berbasis shadcn AlertDialog.
- `LoadingState`: placeholder loading.
- `EmptyState`: tampilan ketika data kosong.
- `index.ts`: barrel exports.

## Pemasangan

Ekstrak folder `src/components/shared` ke root repository sehingga hasilnya:

```text
src/components/shared/
```

Tidak ada file di `src/components/ui` yang ditimpa.

## Dependency

Paket ini menggunakan komponen/dependency yang seharusnya sudah ada dari setup starter:

- `lucide-react`
- komponen shadcn `Button`, `Input`, `Table`, dan `AlertDialog`

Jika build menunjukkan dependency `lucide-react` belum tersedia, jalankan:

```bash
npm install lucide-react
```

## Contoh penggunaan

```tsx
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DataTable,
  PageHeader,
  Pagination,
  SearchInput,
  type DataTableColumn,
} from "@/components/shared"

interface User {
  id: number
  name: string
  email: string
}

const columns: DataTableColumn<User>[] = [
  { id: "name", header: "Nama", cell: (user) => user.name },
  { id: "email", header: "Email", cell: (user) => user.email },
]

export function UsersPage() {
  const [search, setSearch] = useState("")
  const users: User[] = []

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Pengguna"
        description="Kelola data pengguna aplikasi."
        actions={<Button>Tambah Pengguna</Button>}
      />

      <SearchInput value={search} onChange={setSearch} />

      <DataTable
        columns={columns}
        data={users}
        getRowId={(user) => user.id}
        emptyTitle="Pengguna belum tersedia"
        emptyDescription="Tambahkan pengguna untuk mulai mengelola data."
      />

      <Pagination
        currentPage={1}
        totalPages={1}
        onPageChange={(page) => console.log(page)}
      />
    </div>
  )
}
```

## Catatan desain

- Komponen tidak mengunci struktur response API tertentu.
- `DataTable` tidak mengurus fetching, filtering, sorting, atau pagination server-side. Data dan state tetap dikendalikan halaman pemanggil.
- `ConfirmDialog` menerima state `open` dari parent agar mudah dikontrol.
- Komponen ini adalah fondasi generik; sesuaikan dengan kebutuhan soal praktik.
