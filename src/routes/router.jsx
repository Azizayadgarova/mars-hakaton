import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import MainPage from "../pages/MainPage";
import Blog from "../pages/Blog";
import NotFound from "../pages/NotFound";
import Categories from "../pages/Categories";
import CategoryDetails from "../pages/CategoryDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <MainPage /> },
      { path: "categories", element: <Categories /> },
      { path: "blog", element: <Blog /> },
      { path: "*", element: <NotFound /> },
      { path: "categories/:id", element: <CategoryDetails /> }
    ],
  },
]);

export default router;