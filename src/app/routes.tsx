import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Dashboard } from "./pages/Dashboard";
import { ReportLost } from "./pages/ReportLost";
import { ReportFound } from "./pages/ReportFound";
import { BrowseItems } from "./pages/BrowseItems";
import { ItemDetails } from "./pages/ItemDetails";
import { Messages } from "./pages/Messages";
import { Profile } from "./pages/Profile";
import { MyReports } from "./pages/MyReports";
import { Chat } from "./pages/Chat";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/dashboard",
    element: <ProtectedRoute><Dashboard /></ProtectedRoute>,
  },
  {
    path: "/report-lost",
    element: <ProtectedRoute><ReportLost /></ProtectedRoute>,
  },
  {
    path: "/report-found",
    element: <ProtectedRoute><ReportFound /></ProtectedRoute>,
  },
  {
    path: "/browse",
    Component: BrowseItems,
  },
  {
    path: "/item/:id",
    element: <ProtectedRoute><ItemDetails /></ProtectedRoute>,
  },
  {
    path: "/messages",
    element: <ProtectedRoute><Messages /></ProtectedRoute>,
  },
  {
    path: "/chat/:itemId/:otherUserId",
    element: <ProtectedRoute><Chat /></ProtectedRoute>,
  },
  {
    path: "/profile",
    element: <ProtectedRoute><Profile /></ProtectedRoute>,
  },
  {
    path: "/my-reports",
    element: <ProtectedRoute><MyReports /></ProtectedRoute>,
  },
  {
    path: "*",
    element: (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#240046] to-[#3c096c]">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <p className="text-xl mb-6">Page not found</p>
          <a href="/" className="px-6 py-3 bg-[#9d4edd] rounded-xl text-white font-medium hover:bg-[#7b2fbe] transition-all">
            Go Home
          </a>
        </div>
      </div>
    ),
  },
]);
