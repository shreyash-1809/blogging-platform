// src/features/comments/commentSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchComments = createAsyncThunk(
  'comments/fetch',
  async ({ postId, page = 1 }) =>
    (await api.get(`/api/comments/${postId}`, { params: { page } })).data.comments
);

export const addComment = createAsyncThunk(
  'comments/add',
  async ({ postId, content }) =>
    (await api.post(`/api/comments/${postId}`, { content })).data.comment
);

const slice = createSlice({
  name: 'comments',
  initialState: { list: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      });
  },
});

export default slice.reducer;
