import ThemeProvider from "./contexts/ThemeProvider.jsx";
import AuthProvider from "./contexts/AuthProvider.jsx";
import ThemedRoot from "./components/layout/ThemedRoot.jsx";
import AppLayout from "./components/layout/AppLayout.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ThemedRoot>
          <AppLayout />
        </ThemedRoot>
      </AuthProvider>
    </ThemeProvider>
  );
}
