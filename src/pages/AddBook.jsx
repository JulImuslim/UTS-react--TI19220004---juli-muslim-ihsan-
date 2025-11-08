import { useState } from 'react'
import { useLibrary } from '../context/LibraryContext'

export default function AddBook() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('')
  const { addBook } = useLibrary()

  const handleSubmit = e => {
    e.preventDefault()
    if (title && author && category) {
      addBook({ title, author, category })
      setTitle('')
      setAuthor('')
      setCategory('')
      alert('Buku berhasil ditambahkan!')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Tambah Buku Baru</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Judul buku" />
      <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Penulis" />
      <input value={category} onChange={e => setCategory(e.target.value)} placeholder="Kategori" />
      <button type="submit">Tambah</button>
    </form>
  )
}
