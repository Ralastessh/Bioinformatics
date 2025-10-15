import { Link } from 'react-router-dom'
import books from '../store/books'

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold mb-6">Recommended Books</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books.map((b) => (
          <Link key={b.id} to={`/book/${b.id}`} className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <img src={b.coverUrl} alt="" className="aspect-[4/5] w-full object-cover" />
            <div className="p-4">
              <div className="text-xs text-gray-500">{b.genre}</div>
              <div className="mt-1 font-medium line-clamp-1">{b.title}</div>
              <div className="text-sm text-gray-600 line-clamp-1">by {b.author}</div>
              <div className="mt-2 text-yellow-500">{'★★★★★☆☆☆☆☆'.slice(0, b.rating*1) /* placeholder */}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
