import { createBrowserRouter } from "react-router-dom";
import { FirstPage } from "./component/first";
import { BookPage } from "./Pages/BookPage";
import { HostelPage } from "./Pages/HostelPage";
import RatePage from "./Pages/RatePage";


const router = createBrowserRouter([
  { path: "/", element: <FirstPage /> },
  { path: "/book", element: <BookPage /> },
  { path: "/hostel", element: <HostelPage /> },
  { path: "/rates", element: <RatePage /> },
]);

export default router;    
