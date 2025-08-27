import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchPosts = createAsyncThunk('posts/fetch', async (params)=> (await api.get('/api/posts', { params })).data);
export const fetchBySlug = createAsyncThunk('posts/bySlug', async (slug)=> (await api.get(`/api/posts/${slug}`)).data.post);
export const createPost = createAsyncThunk('posts/create', async (payload)=> (await api.post('/api/posts', payload)).data.post);
export const updatePost = createAsyncThunk('posts/update', async ({id, data})=> (await api.patch(`/api/posts/${id}`, data)).data.post);
export const deletePost = createAsyncThunk('posts/delete', async (id)=> (await api.delete(`/api/posts/${id}`)).data);
export const likePost = createAsyncThunk('posts/like', async (id)=> (await api.post(`/api/posts/${id}/like`)).data.likes);

const slice = createSlice({
  name:'posts',
  initialState: { list: [], total: 0, current: null, likes: 0 },
  reducers: {},
  extraReducers:(b)=>{
    b.addCase(fetchPosts.fulfilled, (s,a)=>{ s.list = a.payload.posts; s.total = a.payload.total; });
    b.addCase(fetchBySlug.fulfilled, (s,a)=>{ s.current = a.payload; s.likes = a.payload.likes?.length || 0; });
    b.addCase(createPost.fulfilled, (s,a)=>{ s.list.unshift(a.payload); });
    b.addCase(likePost.fulfilled, (s,a)=>{ s.likes = a.payload; });
    b.addCase(deletePost.fulfilled, (s)=>{ s.current = null; });
  }
});
export default slice.reducer;
