import { useReducer, useCallback } from "react";

const STACK_LIMIT = 30;

const initialState = {
  page: "home",
  mangaId: null,
  readerTarget: null,
  searchParam: null,
  stack: [],
  visited: new Set(["home"]),
};

function navigationReducer(state, action) {
  if (action.type === "back") {
    if (state.stack.length === 0) return state;
    const previous = state.stack[state.stack.length - 1];
    return { ...state, ...previous, stack: state.stack.slice(0, -1) };
  }

  const { page, arg } = action;
  const snapshot = {
    page: state.page,
    mangaId: state.mangaId,
    readerTarget: state.readerTarget,
    searchParam: state.searchParam,
  };

  let { mangaId, readerTarget, searchParam, visited } = state;
  if (page === "manga") {
    mangaId = arg;
  } else if (page === "reader") {
    readerTarget = arg;
  } else {
    if (!visited.has(page)) visited = new Set(visited).add(page);
    if (page === "search") searchParam = arg || null;
  }

  const unchanged = snapshot.page === page
    && (page !== "manga" || snapshot.mangaId === mangaId)
    && (page !== "reader" || snapshot.readerTarget?.chapterId === readerTarget?.chapterId);
  const stack = unchanged ? state.stack : [...state.stack.slice(-(STACK_LIMIT - 1)), snapshot];

  return { page, mangaId, readerTarget, searchParam, visited, stack };
}

export function useNavigation() {
  const [state, dispatch] = useReducer(navigationReducer, initialState);

  const nav = useCallback((page, arg) => {
    dispatch({ type: "navigate", page, arg });
    window.scrollTo(0, 0);
  }, []);

  const goBack = useCallback(() => {
    dispatch({ type: "back" });
    window.scrollTo(0, 0);
  }, []);

  return { ...state, canGoBack: state.stack.length > 0, nav, goBack };
}
