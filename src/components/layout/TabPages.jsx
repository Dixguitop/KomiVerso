import { lazy } from "react";
import { TAB_PAGES } from "../../constants/navigation.js";
import HomePage from "../../pages/HomePage.jsx";

const SearchPage = lazy(() => import("../../pages/SearchPage.jsx"));
const LibraryPage = lazy(() => import("../../pages/LibraryPage.jsx"));
const CalendarPage = lazy(() => import("../../pages/CalendarPage.jsx"));
const ProfilePage = lazy(() => import("../../pages/ProfilePage.jsx"));

export default function TabPages({ page, visited, nav, searchParam, library, history, onLoginRequest }) {
  return TAB_PAGES.filter(name => visited.has(name)).map(name => (
    <div key={name} className={page === name ? "kv-page-enter" : ""} style={{ display: page === name ? "block" : "none" }}>
      {name === "home" && <HomePage nav={nav} history={history} onLoginRequest={onLoginRequest} />}
      {name === "search" && <SearchPage nav={nav} initial={searchParam} />}
      {name === "library" && <LibraryPage library={library} history={history} nav={nav} onLoginRequest={onLoginRequest} />}
      {name === "calendar" && <CalendarPage nav={nav} library={library} />}
      {name === "profile" && <ProfilePage library={library} history={history} nav={nav} onLoginRequest={onLoginRequest} />}
    </div>
  ));
}
