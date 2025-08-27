import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/posts/postSlice';
import { Link } from 'react-router-dom';

export default function Home(){
  const dispatch = useDispatch();
  const list = useSelector(s => s.posts.list) || [];
  const total = useSelector(s => s.posts.total) ?? 0;
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(()=>{ dispatch(fetchPosts({})); }, [dispatch]);

  const onSearch = () => dispatch(fetchPosts({ search, category }));

  return (
    <div className="container-page py-6 space-y-4">
      <div className="card">
        <div className="card-body flex flex-col gap-3 md:flex-row">
          <input className="input md:flex-1" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
          <input className="input md:w-56" placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
          <button className="btn btn-primary" onClick={onSearch}>Search</button>
        </div>
      </div>

      <div className="grid-cards">
        {list.map(p => (
          <Link key={p._id} to={`/post/${p.slug}`} className="card hover:shadow-soft transition">
            <div className="card-body space-y-1">
              <div className="text-lg font-semibold text-slate-900">{p.title}</div>
              <div className="text-sm text-slate-600">{p.category} · {p.tags?.join(', ')}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-sm text-slate-500">Total: {total}</div>
    </div>
  );
}
