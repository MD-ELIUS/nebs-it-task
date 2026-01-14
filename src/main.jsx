import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import DashboardLayout from './layouts/DashboardLayout.jsx';
import CreateNotice from './pages/CreateNotice.jsx';
import NoticeBoard from './pages/NoticeBoard.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AddNewEmployee from './pages/AddNewEmployee.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "/notice-board",
        Component: NoticeBoard,
      } ,
      { path: '/create-notice', Component: CreateNotice },
      { path: '/add-employee', Component: AddNewEmployee },
       
    
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />,
  </StrictMode>,
)
