import './App.css';
import User from './getuser/User';
import AddUser from './adduser/AddUser';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import UpdateUser  from './updateuser/Update';

function App() {
  const router = createBrowserRouter([
      {
        path: "/",
        element: <User />,
      },
      {
        path: "/add",
        element: <AddUser />,
      },
      {
        path: "/update/:id",
        element: <UpdateUser  />,
      },
  ]);

  return (
    <div className="App">
   <RouterProvider router={router} />
    <Toaster position="top-right" reverseOrder={false} />
      {/* your RouterProvider or other components */}
    </div>
  );
}

export default App;
