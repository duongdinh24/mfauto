import { createBrowserRouter } from "react-router";
import HomePage from "@/pages/home";

// import { ChatPage } from "@/pages/dashboard/ChatPage";
// import { SettingsPage } from "@/pages/dashboard/SettingsPage";
// import { LoginPage } from "@/pages/auth/LoginPage";
// import { NotFoundPage } from "@/pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    // loader: async () => {
    //   const res = await fetch("/api/dashboard");
    //   return res.json();
    // },
  },
  // {
  //   path: "/messages",
  //   element: <ChatPage />,
  //   loader: async () => {
  //     const res = await fetch("/api/messages");
  //     return res.json();
  //   },
  // },
  // {
  //   path: "/settings",
  //   element: <SettingsPage />,
  // },
  // {
  //   path: "/login",
  //   element: <LoginPage />,
  // },
  // {
  //   path: "*",
  //   element: <NotFoundPage />,
  // },
]);
