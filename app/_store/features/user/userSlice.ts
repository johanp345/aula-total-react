// app/features/user/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { initialize } from 'next/dist/server/lib/render-server';

export interface UserState {
  id?: number;
  email?: string;
  name?: string;
  roles?: any[];
}

const initialState: UserState = {};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    initializeUser: (state, action: PayloadAction<UserState>) => {
      console.log(action.payload,"action.payload")
      state= action.payload;
      return state;
    },
  },
});

export const { initializeUser } =userSlice.actions;
export default userSlice.reducer;