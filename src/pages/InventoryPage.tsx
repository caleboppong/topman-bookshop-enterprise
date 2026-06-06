import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function InventoryPage() {
  const [books, setBooks] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  async function loadBooks() {
    const { data } = await supabase.from('books').select('*').order('created_at', { ascending: false });
    setBooks(data || []);
  }

  async function addBook(e: React.FormEvent) {
    e.preventDefault();
    await supabase.from('books').insert({ title, barcode: `BK-${Date.now().toString().slice(-6)}`, selling_price: Number(price || 0), reorder_level: 5 });
    setTitle(''); setPrice(''); loadBooks();
  }

  useEffect(() => { loadBooks(); }, []);

  return <section><h1>Inventory</h1><form className="inline-form" onSubmit={addBook}><input placeholder="Book title" value={title} onChange={e => setTitle(e.target.value)} /><input placeholder="Selling price" value={price} onChange={e => setPrice(e.target.value)} /><button>Add Book</button></form><table><thead><tr><th>Barcode</th><th>Title</th><th>Price</th><th>Reorder Level</th></tr></thead><tbody>{books.map(b => <tr key={b.id}><td>{b.barcode}</td><td>{b.title}</td><td>{b.selling_price}</td><td>{b.reorder_level}</td></tr>)}</tbody></table></section>;
}
