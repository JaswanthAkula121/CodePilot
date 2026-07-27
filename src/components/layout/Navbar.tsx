import {
  Bell,
  LoaderCircle,
  Search,
  UserCircle,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  searchAll,
  type GlobalSearchResponse,
} from "../../services/search";

interface FlattenedResult {
  id: string;
  title: string;
  group: "problems" | "notes" | "goals" | "roadmaps";
  subtitle: string;
  href: string;
}

const emptyResults: GlobalSearchResponse = {
  problems: [],
  notes: [],
  goals: [],
  roadmaps: [],
};

function getShortcutLabel() {
  const isMac =
    typeof navigator !== "undefined" &&
    navigator.platform.toLowerCase().includes("mac");

  return isMac ? "⌘K" : "Ctrl+K";
}

export default function Navbar() {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopInputRef = useRef<HTMLInputElement | null>(
    null
  );
  const mobileInputRef = useRef<HTMLInputElement | null>(
    null
  );

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] =
    useState<GlobalSearchResponse>(emptyResults);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDesktopOpen, setIsDesktopOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const shortcutLabel = getShortcutLabel();

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    const trimmedQuery = debouncedQuery.trim();

    if (!trimmedQuery) {
      setResults(emptyResults);
      setError(null);
      setIsLoading(false);
      setSelectedIndex(-1);
      return () => {
        cancelled = true;
      };
    }

    setIsLoading(true);
    setError(null);

    searchAll(trimmedQuery)
      .then((response) => {
        if (!cancelled) {
          setResults(response);
        }
      })
      .catch((searchError) => {
        if (!cancelled) {
          setResults(emptyResults);
          const message =
            searchError instanceof Error
              ? searchError.message
              : "Failed to search";
          setError(message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
          setSelectedIndex(-1);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const flattenedResults = useMemo<FlattenedResult[]>(
    () => [
      ...results.problems.map((problem) => ({
        id: problem.id,
        title: problem.title,
        group: "problems" as const,
        subtitle: `${problem.difficulty} • ${problem.status}`,
        href: "/practice",
      })),
      ...results.notes.map((note) => ({
        id: note.id,
        title: note.title,
        group: "notes" as const,
        subtitle: note.preview,
        href: "/notes",
      })),
      ...results.goals.map((goal) => ({
        id: goal.id,
        title: goal.title,
        group: "goals" as const,
        subtitle: goal.completed
          ? "Completed"
          : "In Progress",
        href: "/goals",
      })),
      ...results.roadmaps.map((roadmap) => ({
        id: roadmap.id,
        title: roadmap.title,
        group: "roadmaps" as const,
        subtitle: `${roadmap.progress}% complete`,
        href: "/roadmaps",
      })),
    ],
    [results]
  );

  const resultCount = flattenedResults.length;
  const hasNoResults =
    !!debouncedQuery.trim() &&
    !isLoading &&
    !error &&
    resultCount === 0;

  const showDesktopPanel =
    isDesktopOpen &&
    (isLoading || !!error || !!debouncedQuery.trim());
  const showMobilePanel =
    isMobileOpen &&
    (isLoading || !!error || !!debouncedQuery.trim());

  useEffect(() => {
    function onDocumentClick(event: MouseEvent) {
      const target = event.target as Node;
      if (
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setIsDesktopOpen(false);
      }
    }

    document.addEventListener("mousedown", onDocumentClick);
    return () => {
      document.removeEventListener(
        "mousedown",
        onDocumentClick
      );
    };
  }, []);

  function closeSearch() {
    setIsDesktopOpen(false);
    setIsMobileOpen(false);
    setSelectedIndex(-1);
  }

  function clearSearch() {
    setQuery("");
    setDebouncedQuery("");
    setError(null);
    setResults(emptyResults);
    setSelectedIndex(-1);
  }

  const openResult = useCallback(
    (index: number) => {
      const item = flattenedResults[index];
      if (!item) {
        return;
      }
      navigate(item.href);
      closeSearch();
    },
    [flattenedResults, navigate]
  );

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const hasMetaShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (hasMetaShortcut) {
        event.preventDefault();
        if (window.innerWidth < 768) {
          setIsMobileOpen(true);
          setTimeout(() => {
            mobileInputRef.current?.focus();
          }, 0);
        } else {
          setIsDesktopOpen(true);
          setTimeout(() => {
            desktopInputRef.current?.focus();
          }, 0);
        }
        return;
      }

      const isSearchActive =
        isDesktopOpen || isMobileOpen;

      if (!isSearchActive) {
        return;
      }

      if (event.key === "Escape") {
        closeSearch();
        return;
      }

      if (
        (event.key === "ArrowDown" ||
          event.key === "ArrowUp") &&
        flattenedResults.length > 0
      ) {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex =
          (selectedIndex +
            direction +
            flattenedResults.length) %
          flattenedResults.length;
        setSelectedIndex(nextIndex);
        return;
      }

      if (
        event.key === "Enter" &&
        selectedIndex >= 0 &&
        selectedIndex < flattenedResults.length
      ) {
        event.preventDefault();
        openResult(selectedIndex);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    flattenedResults,
    isDesktopOpen,
    isMobileOpen,
    openResult,
    selectedIndex,
  ]);

  function renderResultsPanel() {
    return (
      <div className="mt-2 max-h-96 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-900">
        {isLoading ? (
          <div className="flex items-center gap-2 p-3 text-sm text-slate-500 dark:text-slate-300">
            <LoaderCircle size={16} className="animate-spin" />
            Searching...
          </div>
        ) : null}

        {!isLoading && error ? (
          <div className="p-3 text-sm text-red-600 dark:text-red-300">
            {error}
          </div>
        ) : null}

        {!isLoading && !error ? (
          <>
            {results.problems.length > 0 ? (
              <SearchGroup
                title="Problems"
                items={results.problems.map((problem) => ({
                  key: problem.id,
                  title: problem.title,
                  subtitle: `${problem.difficulty} • ${problem.status}`,
                  group: "problems",
                  href: "/practice",
                }))}
                flattenedResults={flattenedResults}
                selectedIndex={selectedIndex}
                onHighlight={setSelectedIndex}
                onSelect={openResult}
              />
            ) : null}

            {results.notes.length > 0 ? (
              <SearchGroup
                title="Notes"
                items={results.notes.map((note) => ({
                  key: note.id,
                  title: note.title,
                  subtitle: note.preview,
                  group: "notes",
                  href: "/notes",
                }))}
                flattenedResults={flattenedResults}
                selectedIndex={selectedIndex}
                onHighlight={setSelectedIndex}
                onSelect={openResult}
              />
            ) : null}

            {results.goals.length > 0 ? (
              <SearchGroup
                title="Goals"
                items={results.goals.map((goal) => ({
                  key: goal.id,
                  title: goal.title,
                  subtitle: goal.completed
                    ? "Completed"
                    : "In Progress",
                  group: "goals",
                  href: "/goals",
                }))}
                flattenedResults={flattenedResults}
                selectedIndex={selectedIndex}
                onHighlight={setSelectedIndex}
                onSelect={openResult}
              />
            ) : null}

            {results.roadmaps.length > 0 ? (
              <SearchGroup
                title="Roadmaps"
                items={results.roadmaps.map((roadmap) => ({
                  key: roadmap.id,
                  title: roadmap.title,
                  subtitle: `${roadmap.progress}% complete`,
                  group: "roadmaps",
                  href: "/roadmaps",
                }))}
                flattenedResults={flattenedResults}
                selectedIndex={selectedIndex}
                onHighlight={setSelectedIndex}
                onSelect={openResult}
              />
            ) : null}
          </>
        ) : null}

        {hasNoResults ? (
          <div className="p-3 text-sm text-slate-500 dark:text-slate-300">
            No results found.
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6 dark:border-slate-800 dark:bg-slate-950">
      <div
        ref={containerRef}
        className="relative hidden w-full max-w-xl md:block"
      >
        <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
          <Search size={18} className="text-slate-500" />
          <input
            ref={desktopInputRef}
            type="text"
            value={query}
            onFocus={() => setIsDesktopOpen(true)}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search problems, notes, goals, roadmaps..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500 dark:text-slate-100"
          />
          {query ? (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <X size={16} />
            </button>
          ) : null}
          <span className="rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-300">
            {shortcutLabel}
          </span>
        </div>

        {showDesktopPanel ? renderResultsPanel() : null}
      </div>

      <button
        type="button"
        onClick={() => {
          setIsMobileOpen(true);
          setTimeout(() => {
            mobileInputRef.current?.focus();
          }, 0);
        }}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 md:hidden dark:border-slate-700 dark:text-slate-200"
      >
        <Search size={16} />
        Search
      </button>

      <div className="ml-4 flex items-center gap-4 md:gap-6">
        <Bell
          size={22}
          className="cursor-pointer text-slate-600 hover:text-blue-600 dark:text-slate-300"
        />

        <UserCircle
          size={32}
          className="cursor-pointer text-slate-700 dark:text-slate-200"
        />
      </div>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-50 bg-slate-950/40 p-4 md:hidden">
          <div className="mx-auto w-full max-w-lg rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700">
              <Search size={18} className="text-slate-500" />
              <input
                ref={mobileInputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search everything..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500 dark:text-slate-100"
              />
              {query ? (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X size={16} />
                </button>
              ) : null}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={16} />
              </button>
            </div>
            {showMobilePanel ? renderResultsPanel() : null}
          </div>
        </div>
      ) : null}
    </header>
  );
}

interface SearchGroupItem {
  key: string;
  title: string;
  subtitle: string;
  group: FlattenedResult["group"];
  href: string;
}

interface SearchGroupProps {
  title: string;
  items: SearchGroupItem[];
  flattenedResults: FlattenedResult[];
  selectedIndex: number;
  onHighlight: (index: number) => void;
  onSelect: (index: number) => void;
}

function SearchGroup({
  title,
  items,
  flattenedResults,
  selectedIndex,
  onHighlight,
  onSelect,
}: SearchGroupProps) {
  return (
    <section className="pb-2">
      <h3 className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {title}
      </h3>
      <div className="space-y-1">
        {items.map((item) => {
          const index = flattenedResults.findIndex(
            (result) =>
              result.id === item.key &&
              result.group === item.group &&
              result.href === item.href
          );
          const isActive = selectedIndex === index;

          return (
            <button
              key={`${item.group}-${item.key}`}
              type="button"
              onMouseEnter={() => onHighlight(index)}
              onClick={() => onSelect(index)}
              className={`block w-full rounded-md px-2 py-2 text-left ${
                isActive
                  ? "bg-blue-50 dark:bg-blue-900/40"
                  : "hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {item.title}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-300">
                {item.subtitle}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}