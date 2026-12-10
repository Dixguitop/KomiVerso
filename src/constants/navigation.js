import { Home, Search, Library, User, Calendar as CalendarIcon } from "lucide-react";

export const DEFAULT_TAB_ORDER = ["home", "search", "calendar", "library", "profile"];

export const TAB_PAGES = ["home", "search", "library", "calendar", "profile"];

export const TAB_META = {
  home: { labelKey: "home", Icon: Home },
  search: { labelKey: "search", Icon: Search },
  calendar: { labelKey: "calendar", Icon: CalendarIcon },
  library: { labelKey: "library", Icon: Library },
  profile: { labelKey: "profile", Icon: User },
};
