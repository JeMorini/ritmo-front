import { BrowserRouter } from 'react-router-dom'
import { AppRouter } from '@/app/router'
import { StoreProvider } from '@/app/store'

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </StoreProvider>
  )
}
