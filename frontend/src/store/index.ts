import { configureStore } from '@reduxjs/toolkit'
import walletReducer from './slices/walletSlice'
import projectReducer from './slices/projectSlice'
import templateReducer from './slices/templateSlice'

export const store = configureStore({
  reducer: {
    wallet: walletReducer,
    project: projectReducer,
    template: templateReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['wallet/setAccount', 'wallet/setChainId'],
      },
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
