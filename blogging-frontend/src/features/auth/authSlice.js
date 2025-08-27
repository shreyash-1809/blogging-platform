import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

const tokenKey = 'token';
export const login = createAsyncThunk('auth/login', async (payload)=> (await api.post('/api/auth/login', payload)).data);
export const register = createAsyncThunk('auth/register', async (payload)=> (await api.post('/api/auth/register', payload)).data);

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, token: localStorage.getItem(tokenKey) || null },
  reducers: {
    logout: (s)=>{ s.user=null; s.token=null; localStorage.removeItem(tokenKey); }
  },
  extraReducers: (b)=>{
    b.addCase(login.fulfilled, (s,a)=>{ s.user=a.payload.user; s.token=a.payload.token; localStorage.setItem(tokenKey, a.payload.token); });
    b.addCase(register.fulfilled, (s,a)=>{ s.user=a.payload.user; s.token=a.payload.token; localStorage.setItem(tokenKey, a.payload.token); });
  }
});
export const { logout } = slice.actions;
export default slice.reducer;
