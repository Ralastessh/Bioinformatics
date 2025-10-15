export type Review = {
  id: string
  author: string
  stars: number
  date: string
  text: string
  helpful: number
  replies: number
}

export type Book = {
  id: number
  title: string
  author: string
  genre: string
  coverUrl: string
  description: string
  publisher: string
  publicationDate: string
  pages: number
  language: string
  rating: number
  reviewCount: number
  ratingBreakdown: [number, number, number, number, number]
  price: number
  reviews: Review[]
}

const books: Book[] = [
  {
    id: 1,
    title: 'The Midnight Garden',
    author: 'Eleanor Ashford',
    genre: 'Fiction',
    coverUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop',
    description:
      'In the heart of Victorian England, a mysterious garden holds secrets that transcend time. When young botanist Clara discovers an ancient key in her grandmother\'s attic, she unlocks more than just a forgotten gate. As past and present intertwine, Clara must navigate a world where every flower tells a story, and some truths are better left buried. A mesmerizing tale of mystery, romance, and the enduring power of nature.',
    publisher: 'Midnight Press',
    publicationDate: 'March 15, 2024',
    pages: 384,
    language: 'English',
    rating: 4.4,
    reviewCount: 5,
    ratingBreakdown: [3, 1, 1, 0, 0],
    price: 24.99,
    reviews: [
      {
        id: 'r1',
        author: 'Sarah Mitchell',
        stars: 5,
        date: 'October 12, 2025',
        text:
          "Absolutely captivating! This book kept me up all night. The character development is phenomenal, and the plot twists are unexpected yet perfectly executed. I couldn't put it down. Highly recommend to anyone who loves a good mystery with deep emotional undertones.",
        helpful: 24,
        replies: 3,
      },
      {
        id: 'r2',
        author: 'James Cooper',
        stars: 4,
        date: 'October 8, 2025',
        text:
          'A solid read with compelling storytelling. The author has a unique voice that draws you in from the first page. My only critique is that the pacing in the middle section felt a bit slow, but the ending more than made up for it.',
        helpful: 15,
        replies: 1,
      },
      {
        id: 'r3',
        author: 'Emily Chen',
        stars: 5,
        date: 'October 5, 2025',
        text:
          "One of the best books I've read this year! The prose is beautiful, the themes are thought-provoking, and the emotional depth is remarkable. This is the kind of book that stays with you long after you've finished reading.",
        helpful: 31,
        replies: 5,
      },
    ],
  },
  {
    id: 2,
    title: 'Whispers in the Library',
    author: 'Adrian Lowe',
    genre: 'Mystery',
    coverUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop',
    description:
      'A rare manuscript disappears from a historic university library, setting off a trail of clues that reveals a centuries-old conspiracy. Graduate student Mara teams up with an enigmatic archivist to decipher puzzles hidden in plain sight among the stacks.',
    publisher: 'Cedar & Ink',
    publicationDate: 'July 9, 2023',
    pages: 416,
    language: 'English',
    rating: 4.2,
    reviewCount: 12,
    ratingBreakdown: [6, 3, 2, 1, 0],
    price: 19.99,
    reviews: [],
  },
]

export default books
