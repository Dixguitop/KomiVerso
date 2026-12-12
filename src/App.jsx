import ThemeProvider from "./contexts/ThemeProvider.jsx";
import AuthProvider from "./contexts/AuthProvider.jsx";
import ThemedRoot from "./components/layout/ThemedRoot.jsx";
import AppLayout from "./components/layout/AppLayout.jsx";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ThemedRoot>
          <ErrorBoundary>
            <AppLayout />
          </ErrorBoundary>
        </ThemedRoot>
      </AuthProvider>
    </ThemeProvider>
  );
}
