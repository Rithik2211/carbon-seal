import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface WalletState {
  isConnected: boolean
  account: string | null
  chainId: string | null
  balance: string | null
  isConnecting: boolean
  error: string | null
}

const initialState: WalletState = {
  isConnected: false,
  account: null,
  chainId: null,
  balance: null,
  isConnecting: false,
  error: null,
}

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setConnecting: (state, action: PayloadAction<boolean>) => {
      state.isConnecting = action.payload
    },
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload
    },
    setAccount: (state, action: PayloadAction<string | null>) => {
      state.account = action.payload
    },
    setChainId: (state, action: PayloadAction<string | null>) => {
      state.chainId = action.payload
    },
    setBalance: (state, action: PayloadAction<string | null>) => {
      state.balance = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    resetWallet: (state) => {
      state.isConnected = false
      state.account = null
      state.chainId = null
      state.balance = null
      state.error = null
    },
  },
})

export const {
  setConnecting,
  setConnected,
  setAccount,
  setChainId,
  setBalance,
  setError,
  resetWallet,
} = walletSlice.actions

export default walletSlice.reducer
