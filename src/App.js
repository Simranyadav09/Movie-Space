import Home from './components/Home';
import Dynamic from './components/Dynamic';
import './App.css';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const router=createBrowserRouter(
  [
    {
      path: "/",
        element: <Home />
    },
    {
      path: "/movies/:movie_id",
        element:<Dynamic/>
    }
  ]
)

function App() {
  return (
    <>
    <RouterProvider router={router} />
    </>
  );
}

export default App;
