import { lazy, Suspense, useState, useCallback } from "react";
import { Loader } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.js";
import { useNavigation } from "../../hooks/useNavigation.js";
import { useLibrary } from "../../hooks/useLibrary.js";
import { useHistory } from "../../hooks/useHistory.js";
import TopBar from "./TopBar.jsx";
import BottomNav from "./BottomNav.jsx";
import FloatingButtons from "./FloatingButtons.jsx";
import TabPages from "./TabPages.jsx";
import AuthModals from "../modals/AuthModals.jsx";
import SocialModal from "../modals/SocialModal.jsx";

const MangaPage = lazy(() => import("../../pages/MangaPage.jsx"));
const ReaderPage = lazy(() => import("../../pages/ReaderPage.jsx"));
const AdminPage = lazy(() => import("../../pages/AdminPage.jsx"));
const NotFoundPage = lazy(() => import("../../pages/NotFoundPage.jsx"));
const SideDrawer = lazy(() => import("../navigation/SideDrawer.jsx"));

const BOTTOM_NAV_HEIGHT = 64;

function PageSpinner() {
  return <div className="p-6 flex justify-center"><Loader className="animate-spin" /></div>;
}

export default function AppLayout() {
  const auth = useAuth();
  const { page, mangaId, readerTarget, searchParam, visited, canGoBack, nav, goBack, resolving, resolveError, retryResolve } = useNavigation();
  const [authModal, setAuthModal] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerRequested, setDrawerRequested] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const library = useLibrary(auth.user?.email);
  const history = useHistory(auth.user?.email, auth);

  const requestLogin = useCallback(() => setAuthModal("login"), []);
  const openMenu = useCallback(() => { setDrawerRequested(true); setMenuOpen(true); }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openSocial = useCallback(() => setSocialOpen(true), []);
  const closeSocial = useCallback(() => setSocialOpen(false), []);

  if (!auth.ready) return <div className="h-screen flex items-center justify-center"><Loader className="animate-spin" /></div>;

  const isReader = page === "reader" && !resolving;

  return (
    <div className="max-w-lg mx-auto min-h-screen relative" style={{ paddingBottom: isReader ? 0 : BOTTOM_NAV_HEIGHT }}>
      {!isReader && <TopBar nav={nav} onLoginRequest={requestLogin} canGoBack={canGoBack} goBack={goBack} onMenu={openMenu} />}

      {drawerRequested && (
        <Suspense fallback={null}>
          <SideDrawer open={menuOpen} onClose={closeMenu} nav={nav} onLoginRequest={requestLogin} />
        </Suspense>
      )}

      <Suspense fallback={<PageSpinner />}>
        {resolving ? (
          resolveError ? <NotFoundPage nav={nav} variant="error" onRetry={retryResolve} /> : <PageSpinner />
        ) : (
          <>
            <TabPages page={page} visited={visited} nav={nav} searchParam={searchParam} library={library} history={history.history} onLoginRequest={requestLogin} />
            {page === "manga" && <MangaPage id={mangaId} nav={nav} library={library} onLoginRequest={requestLogin} />}
            {isReader && <ReaderPage key={readerTarget?.chapterId} target={readerTarget} nav={nav} history={history} goBack={canGoBack ? goBack : null} />}
            {page === "admin" && <AdminPage nav={nav} onLoginRequest={requestLogin} />}
            {page === "notfound" && <NotFoundPage nav={nav} />}
          </>
        )}
      </Suspense>

      {!isReader && <BottomNav page={page} nav={nav} />}
      {!isReader && <FloatingButtons onOpenSocial={openSocial} />}
      <SocialModal open={socialOpen} onClose={closeSocial} />
      <AuthModals authModal={authModal} setAuthModal={setAuthModal} />
    </div>
  );
}
