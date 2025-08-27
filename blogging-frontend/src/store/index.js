import { configureStore } from '@reduxjs/toolkit';
import auth from '../features/auth/authSlice';
import posts from '../features/posts/postSlice';
import comments from '../features/comments/commentSlice';

export const store = configureStore({
  reducer: { auth, posts, comments },
});
