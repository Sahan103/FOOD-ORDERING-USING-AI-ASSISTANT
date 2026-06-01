import { createRoot } from 'react-dom/client';
import React from 'react';
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import App from './App';
import LoginPage from './components/LoginPage';
import CartPage from './components/CartPage';
import HomePage from './components/HomePage';
import ProfilePage from './components/ProfilePage';
import OrdersPage from './components/Orders';
import ItemsPage from './components/ItemsPage';
import NotFoundPage from './components/NotFoundPage';
import OurStoryPage from './components/OurStoryPage';
import CareersPage from './components/CareersPage';
import PressPage from './components/PressPage';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';
import FAQPage from './components/FAQPage';
import TermsPage from './components/TermsPage';
import PrivacyPage from './components/PrivacyPage';
import HelpPage from './components/HelpPage';
import './theme.css';


const router = createBrowserRouter([
  {
    path:'/',
    element:<App />,
    children:[
      {
        path:'/',
        element:<HomePage />,
      },
      {
        path:'/home',
        element:<HomePage />,
      },
      {
        path:'/login',
        element:<LoginPage />,
      },
      {
        path:'/cart',
        element:<CartPage />,
      },
      {
        path:'/profile',
        element:<ProfilePage />,
      },
      {
        path:'/orders',
        element:<OrdersPage />,
      },
      {
        path:'/menu',
        element:<ItemsPage />,
      },
      {
        path:'/offers',
        element:<LoginPage />,
      },
      {
        path:'/careers',
        element:<CareersPage />,
      },
      {
        path:'/press',
        element:<PressPage />,
      },
      {
        path:'/blog',
        element:<BlogPage />,
      },
      {
        path:'/contact',
        element:<ContactPage />,
      },
      {
        path:'/faq',
        element:<FAQPage />,
      },
      {
        path:'/terms',
        element:<TermsPage />,
      },
      {
        path:'/privacy',
        element:<PrivacyPage />,
      },
      {
        path:'/help',
        element:<HelpPage />,
      },
      {
        path:'/about',
        element:<OurStoryPage />,
      },
      {
        path:'*',
        element:<NotFoundPage />,
      },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)