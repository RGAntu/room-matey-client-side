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
import Login from './pages/Login.jsx';
import SignUp from './pages/SignUp.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import PrivateRoute from './contexts/PrivateRoute.jsx';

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
        element: <PrivateRoute><AddRoommate></AddRoommate> </PrivateRoute> ,
      },
      {
        path:"browseListings",
        element: <PrivateRoute><BrowseListings></BrowseListings></PrivateRoute> 
      },
      {
        path: "myListings",
        element: <PrivateRoute> <MyLIstings></MyLIstings></PrivateRoute> 
      }
    ]
  },
  {
    path:"login",
    element: <Login></Login>
  },
  {
    path: "signUp",
    element: <SignUp></SignUp>
  },
  {
    path: "/*",
    element: <Error></Error>,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
