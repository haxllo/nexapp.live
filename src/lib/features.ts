export type FeatureGroup = {
  id: string;
  title: string;
  lede: string;
  items: { title: string; body: string; detail?: string }[];
};

export const featureGroups: FeatureGroup[] = [
  {
    id: "search",
    title: "Search",
    lede: "Find what is on the machine, not what an index thinks should be popular.",
    items: [
      {
        title: "Fuzzy matching",
        body: "Typo tolerant matching over app names, file names, and paths. Results are ranked by relevance, recency, and how often you open them.",
        detail: "tantivy",
      },
      {
        title: "Scopes and the query DSL",
        body: "Narrow the pool with a prefix, then keep typing. Combine filters with AND, OR, NOT, or exclude terms with a leading minus.",
        detail: "@apps, @files, ext:pdf, modified:week, -node_modules",
      },
      {
        title: "NTFS discovery",
        body: "On NTFS drives Nex reads the master file table instead of walking every folder, then falls back to a directory walk where that does not pay off. Watchers keep the result current.",
        detail: 'file_discovery_backend = "auto"',
      },
      {
        title: "A live index",
        body: "A separate indexer process reads your roots once and watches them. Files that appear while Nex is running show up without a manual reindex, and discovery stays off the panel's thread.",
      },
    ],
  },
  {
    id: "launch",
    title: "Launch and act",
    lede: "The field is not only for opening things. It can create, calculate, and control.",
    items: [
      {
        title: "Quick Launch",
        body: "Pinned apps appear when the query is empty, in the order you set. Auto-fill can top up the remaining slots from usage.",
        detail: "quick_launch.max_items = 6",
      },
      {
        title: "Actions",
        body: "Power actions, uninstall entries, and plugin actions run by name. Plugin commands stay blocked while safe mode is on. Command mode keeps all of it out of the way until you ask.",
        detail: "> restart",
      },
      {
        title: "Create files and folders",
        body: "When a typed name has no local match, Nex offers to create it in your default folder, with the extensions you allow.",
        detail: 'create_file_extensions = ["md", "txt", ...]',
      },
      {
        title: "Links and web search",
        body: "A bare domain opens in the default browser. Everything else can go to Google, DuckDuckGo, Bing, Brave, Startpage, Ecosia, Yahoo, or a custom template.",
      },
      {
        title: "Calculator",
        body: "Arithmetic evaluates inline with correct precedence and parentheses, so a number is never a reason to leave the keyboard.",
      },
      {
        title: "Clipboard history",
        body: "Recent copies become searchable, with a retention window and patterns that are never captured. Storage is encrypted with DPAPI.",
        detail: "clipboard_retention_minutes = 480",
      },
    ],
  },
  {
    id: "panel",
    title: "The panel",
    lede: "A real window, drawn the way the rest of the desktop is drawn.",
    items: [
      {
        title: "Glass, acrylic, black, or white",
        body: "Glass captures the desktop behind the panel and bends it into the rim. Acrylic frosts the same backdrop evenly, with no lens. Opaque modes skip that work entirely.",
        detail: 'panel_background = "glass" | "acrylic" | "black" | "white"',
      },
      {
        title: "Compact or expanded",
        body: "Compact opens as a bare search field until you type. Expanded shows the idle app list, with Quick Launch filled. Applications can be tiles or rows; files and actions stay as rows.",
        detail: 'view_mode = "compact" · grid_view = false',
      },
      {
        title: "Keyboard first, mouse welcome",
        body: "Arrows move the selection, Enter opens it, Esc closes the panel. Right-click a result for run as admin, copy path, open folder, pin, or uninstall.",
      },
      {
        title: "Game mode",
        body: "Suppress the hotkey while a fullscreen game is in front, so an accidental key press never pulls you out of a match.",
        detail: "game_mode_enabled = false",
      },
      {
        title: "An assistant with hands",
        body: "Chat reads a file, writes one, makes a folder, moves something, or runs PowerShell. Every step that touches the disk arrives as a card you can refuse, and a delete goes to the Recycle Bin.",
        detail: "Tab opens Chat",
      },
      {
        title: "Media and power",
        body: "Play, pause, skip, and set volume, or lock, sleep, restart, and shut down, without opening another window.",
      },
    ],
  },
  {
    id: "engineering",
    title: "Under the hood",
    lede: "Short paths, small surfaces, and no background work on the critical keystroke.",
    items: [
      {
        title: "Three processes, one panel",
        body: "NexUIProcess draws the panel and runs search. NexIndexerProcess owns discovery, watchers, and the SQLite index. NexHelper brokers the hotkey and allowlisted input, elevated.",
      },
      {
        title: "Warm, then released",
        body: "The WebView stays resident for a fast second open, while the icon cache is trimmed on idle. The panel hides before the next state is pushed, so closing does not flash.",
      },
      {
        title: "Updates without nagging",
        body: "The updater is part of Nex. Checks run in the background, a pill appears only when there is something to install, and a failed install puts the previous version back.",
      },
      {
        title: "Diagnostics you opt into",
        body: "A diagnostics bundle is a command away. Raw config and recent logs stay out of it unless you opt in.",
        detail: "NexUIProcess.exe --diagnostics-bundle",
      },
      {
        title: "A helper for the hard keys",
        body: "A separate helper owns activation and allowlisted key simulation, which is what makes the single Win key reliable next to the system shell.",
      },
      {
        title: "Local state",
        body: "History, bookmarks, and settings live in SQLite with WAL mode, and the file index is SQLite too. The config is a plain TOML file that hot-reloads in about a second.",
      },
    ],
  },
];
