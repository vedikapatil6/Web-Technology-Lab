import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Notification {
  id: string
  message: string
}

interface NotificationState {
  items: Notification[]
}

const initialState: NotificationState = {
  items: [],
}

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<string>) => {
      state.items.unshift({
        id: crypto.randomUUID(),
        message: action.payload,
      })
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (notification) => notification.id !== action.payload,
      )
    },
  },
})

export const { addNotification, removeNotification } = notificationSlice.actions
export default notificationSlice.reducer
