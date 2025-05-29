import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import AddRoommate from "./pages/addRoommate/AddRoommate.jsx";
import BrowseListings from "./pages/browseListing/BrowseListings.jsx";
import MyLIstings from "./pages/myListing/MyLIstings.jsx";
import Error from "./components/Error.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import AuthProvider from "./contexts/AuthProvider.jsx";
import PrivateRoute from "./contexts/PrivateRoute.jsx";
import ViewDetails from "./pages/ViewDetails.jsx";
import Update from "./pages/Update.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        loader: () =>
          fetch("https://room-matey-server.vercel.app/addRoomMates"),
        element: <Home></Home>,
      },
      {
        path: "addRoommate",
        element: (
          <PrivateRoute>
            <AddRoommate></AddRoommate>{" "}
          </PrivateRoute>
        ),
      },
      {
        path: "browseListings",
        loader: () =>
          fetch("https://room-matey-server.vercel.app/addRoomMates"),
        element: <BrowseListings></BrowseListings>,
      },
      {
        path: "myListings",
        loader: () =>
          fetch("https://room-matey-server.vercel.app/addRoomMates"),
        element: (
          <PrivateRoute>
            {" "}
            <MyLIstings></MyLIstings>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "viewDetails/:id",
    loader: ({ params }) =>
    fetch(`https://room-matey-server.vercel.app/addRoomMates/${params.id}`),
    element: (
      <PrivateRoute>
        {" "}
        <ViewDetails></ViewDetails>{" "}
      </PrivateRoute>
    ),
  },
  {
    path:"update/:id",
    loader: ({ params }) =>
    fetch(`https://room-matey-server.vercel.app/addRoomMates/${params.id}`),
    element: <PrivateRoute>
        {" "}
        <Update></Update>{" "}
      </PrivateRoute>
  },
  {
    path: "login",
    element: <Login></Login>,
  },
  {
    path: "signUp",
    element: <SignUp></SignUp>,
  },
  {
    path: "/*",
    element: <Error></Error>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
