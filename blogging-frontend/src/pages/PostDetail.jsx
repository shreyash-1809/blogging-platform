import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef } from 'react';
import { fetchBySlug, likePost } from '../features/posts/postSlice';
import { fetchComments, addComment } from '../features/comments/commentSlice';
import { useParams } from 'react-router-dom';

export default function PostDetail(){
  const { slug } = useParams();
  const dispatch = useDispatch();
  const post = useSelector(s=>s.posts.current);
  const likes = useSelector(s=>s.posts.likes);
  const comments = useSelector(s=>s.comments.list);
  const inputRef = useRef(null);

  useEffect(()=>{ dispatch(fetchBySlug(slug)); }, [slug, dispatch]);
  useEffect(()=>{ if(post?._id) dispatch(fetchComments({ postId: post._id })); }, [post?._id, dispatch]);

  const postComment = () => {
    const val = inputRef.current?.value?.trim();
    if (post?._id && val) {
      dispatch(addComment({ postId: post._id, content: val }));
      inputRef.current.value = '';
    }
  };

  if(!post) return <div className="container-page py-6">Loading...</div>;

  return (
    <div className="container-page py-6 space-y-4">
      <div className="card">
        <div className="card-body space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">{post.title}</h1>
          <div className="prose-post" dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className="flex items-center gap-2">
            <button className="btn btn-primary" onClick={()=>dispatch(likePost(post._id))}>
              Like ({likes})
            </button>
            {post.category && <span className="pill pill-primary">{post.category}</span>}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Comments</div></div>
        <div className="card-body space-y-3">
          <div className="flex gap-2">
            <input ref={inputRef} className="input flex-1" placeholder="Write a comment" />
            <button className="btn btn-secondary" onClick={postComment}>Post</button>
          </div>
          <ul className="space-y-2">
            {comments.map(c => (
              <li key={c._id} className="card">
                <div className="card-body">{c.content}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
