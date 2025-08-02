import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Portfolio from './Components/Portfolio/Portfolio'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Home from './Components/Home/Home'

export default function App() {
    const router =  createBrowserRouter([
      {
        path:"/",
        element: <Layout />,
        children: [
          {
            path: "portfolio",
            element: <Portfolio />
          },
          {
            path: "about",
            element: <About />
          },
          {
            path: "contact",
            element: <Contact />
          },
          {
           path:"",
           element:<Home/>
          },{
            path: "*",
            element: <h1 className='text-center'>not found</h1>
          }
        ]
      }
    ])
  return (
    
    <div>
        <RouterProvider router={router}/>
    </div>
  )
}
