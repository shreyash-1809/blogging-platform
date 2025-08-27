import { useDispatch, useSelector } from 'react-redux';
import { createPost, updatePost } from '../features/posts/postSlice';
import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function CreateEdit(){
  const current = useSelector(s=>s.posts.current);
  const [title,setTitle]=useState(current?.title||'');
  const [content,setContent]=useState(current?.content||'');
  const [tags,setTags]=useState(current?.tags?.join(',')||'');
  const [category,setCategory]=useState(current?.category||'');
  const dispatch = useDispatch();

  const submit = () => {
    const payload = { title, content, tags: tags.split(',').map(t=>t.trim()).filter(Boolean), category };
    current ? dispatch(updatePost({ id: current._id, data: payload })) : dispatch(createPost(payload));
  };

  return (
    <div className="container-page py-6 space-y-4">
      <div className="card">
        <div className="card-body space-y-4">
          <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
          <div className="rounded-lg border border-slate-200 overflow-hidden bg-white">
            <ReactQuill value={content} onChange={setContent} />
          </div>
          <div className="flex flex-col gap-2 md:flex-row">
            <input className="input md:flex-1" placeholder="tag1, tag2" value={tags} onChange={e=>setTags(e.target.value)} />
            <input className="input md:flex-1" placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={submit}>Save</button>
        </div>
      </div>
    </div>
  );
}
