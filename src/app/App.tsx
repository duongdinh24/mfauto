import { RouterProvider } from "react-router/dom";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { router } from "./routes";
// import { ThemeProvider } from "@/shared/providers/theme-provider";
// import { Toaster } from "@/components/ui/sonner";
// import { AppStateProvider } from "@/shared/state/AppStateProvider";

// const queryClient = new QueryClient();

export default function App() {
  return (
    // <ThemeProvider defaultTheme="light" storageKey="mfauto-theme">
    //   <QueryClientProvider client={queryClient}>
    //     <AppStateProvider>
          <RouterProvider router={router} />
          // <Toaster />
    //     </AppStateProvider>
    //   </QueryClientProvider>
    // </ThemeProvider>
  );
}
