import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import books from '../store/books'
import { Reviews } from '../sections/Reviews'

export default function DetailPage() {
  const { id } = useParams()
  const book = useMemo(() => books.find((b) => String(b.id) === String(id)) || books[0], [id])

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-[420px,1fr] gap-8">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <img src={book.coverUrl} alt="" className="aspect-[4/5] w-full object-cover" />
        </div>
        <div className="flex flex-col">
          <div className="text-xs font-medium text-gray-600">{book.genre}</div>
          <h1 className="text-2xl font-semibold mt-1">{book.title}</h1>
          <div className="text-gray-600">by {book.author}</div>

          <div className="mt-3 flex items-center gap-2">
            <Stars rating={book.rating} />
            <div className="text-sm text-gray-600">{book.rating.toFixed(1)} <span className="ml-1">({book.reviewCount} reviews)</span></div>
          </div>

          <p className="mt-5 text-gray-700 leading-7">{book.description}</p>

          <div className="grid grid-cols-2 gap-8 mt-8">
            <Info label="Publisher" value={book.publisher} />
            <Info label="Publication Date" value={book.publicationDate} />
            <Info label="Pages" value={String(book.pages)} />
            <Info label="Language" value={book.language} />
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button className="flex-1 h-12 rounded-lg bg-gray-900 text-white font-medium">Add to Cart - ${book.price.toFixed(2)}</button>
            <button aria-label="Wishlist" className="h-12 w-12 rounded-lg border border-gray-300 bg-white">♡</button>
          </div>
        </div>
      </div>

      <Reviews book={book} />
    </div>
  )
}

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating)
  return (
    <div className="flex">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-5 w-5 ${i < full ? 'text-yellow-500' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118L10.5 13.348a1 1 0 00-1.175 0l-2.885 2.133c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.806 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-gray-500">{label}</div>
      <div className="mt-1 font-medium text-gray-900">{value}</div>
    </div>
  )
}
