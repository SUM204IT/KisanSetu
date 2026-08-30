import React from 'react'
import { RouterProvider } from 'react-router'
import { router } from '../app.routes'

const App = () => {
  return (
    // <AuthProvider>
      <RouterProvider router={router}/>
  )
}

export default App
