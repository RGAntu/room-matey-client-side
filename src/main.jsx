import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';
import AddRoommate from './pages/addRoommate/AddRoommate.jsx';
import BrowseListings from './pages/browseListing/BrowseListings.jsx';
import MyLIstings from './pages/myListing/MyLIstings.jsx';
import Error from './components/Error.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children:[
      {
        index: true,
        loader: () => fetch("http://localhost:3000/addRoomMates"),
        element: <Home></Home>
      },
      {
        path:"addRoommate",
        element: <AddRoommate></AddRoommate>,
      },
      {
        path:"browseListings",
        element: <BrowseListings></BrowseListings>
      },
      {
        path: "myListings",
        element: <MyLIstings></MyLIstings>
      }
    ]
  },
  {
    path: "/*",
    element: <Error></Error>,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
