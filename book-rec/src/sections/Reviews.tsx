import { useMemo, useState } from 'react'
import type { Book } from '../store/books'

export function Reviews({ book }: { book: Book }) {
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [text, setText] = useState('')

  const distribution = useMemo(() => book.ratingBreakdown, [book])
  const total = distribution.reduce((a, b) => a + b, 0)
  const avg = book.rating

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="text-5xl font-semibold">{avg.toFixed(1)}</div>
          <div className="mt-2 flex items-center gap-2">
            <Stars value={Math.round(avg)} />
            <div className="text-gray-600">Based on {total} reviews</div>
          </div>
          <div className="mt-6 space-y-2">
            {[5,4,3,2,1].map((s, idx) => {
              const count = distribution[s - 1]
              const width = total ? (count / total) * 100 : 0
              return (
                <div key={s} className="flex items-center gap-3">
                  <div className="w-10 text-sm text-gray-600">{s} stars</div>
                  <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div className="h-full bg-yellow-400" style={{ width: `${width}%` }} />
                  </div>
                  <div className="w-6 text-sm text-gray-600 text-right">{count}</div>
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="font-medium mb-3">Write a Review</h3>
          <div className="space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full h-11 rounded-lg border border-gray-300 px-3 focus:outline-none focus:ring-2 focus:ring-gray-900/10" />

            <div>
              <div className="text-sm text-gray-600 mb-1">Your Rating</div>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button key={i} type="button" aria-label={`Rate ${i+1}`} onClick={() => setRating(i+1)} className={`p-1 ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`}>
                    <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118L10.5 13.348a1 1 0 00-1.175 0l-2.885 2.133c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.806 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Share your thoughts about this book..." rows={5} className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10" />
              <div className="text-xs text-gray-500 mt-1">{text.length} characters</div>
            </div>

            <button className="w-full h-11 rounded-lg bg-gray-500 text-white">Submit Review</button>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-6">
        {book.reviews.map((r) => (
          <article key={r.id} className="rounded-xl border border-gray-200 p-6 bg-white">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center font-medium text-gray-600">{r.author[0]}</div>
              <div className="flex-1">
                <div className="font-medium">{r.author}</div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Stars value={r.stars} />
                  <span>{r.date}</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-gray-700 leading-7">{r.text}</p>
            <div className="mt-4 flex items-center gap-6 text-gray-600">
              <button className="text-sm">👍 Helpful ({r.helpful})</button>
              <button className="text-sm">💬 {r.replies} {r.replies === 1 ? 'Reply' : 'Replies'}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-5 w-5 ${i < value ? 'text-yellow-500' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118L10.5 13.348a1 1 0 00-1.175 0l-2.885 2.133c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.806 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}
