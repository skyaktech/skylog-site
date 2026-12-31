// What was measured on 28 December 2026, with an M4 Max and macOS 27.0.1.
// The log is what `generate-log` of Skylog writes without options: 8 GB, 64 million lines, in the file cache.

export interface Tool {
  name: string;
  /** Seconds until the whole log is read. */
  read: number;
  readText: string;
  /** Filter for INFO, which 24 million lines have. */
  filter: string;
  /** With the log open, all processes of the tool together. */
  memory: string;
  runsOn: string;
}

export const tools: Tool[] = [
  { name: "Skylog", read: 0.1, readText: "0.1 s", filter: "0.47 s", memory: "110 MB", runsOn: "macOS, Linux" },
  { name: "klogg", read: 1.35, readText: "1.3 s", filter: "0.70 s", memory: "448 MB", runsOn: "macOS, Linux, Windows" },
  { name: "VS Code", read: 15.7, readText: "15.7 s", filter: "No line filter", memory: "9.4 GB", runsOn: "macOS, Linux, Windows" },
  { name: "less", read: 21.7, readText: "21.7 s", filter: "21.1 s", memory: "2 MB", runsOn: "Almost everything" },
];
