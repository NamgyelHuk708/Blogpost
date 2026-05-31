export const posts = [
  {
    id: "1",
    title: "Building a Key-Value Store in C from Scratch",
    excerpt:
      "Exploring B-Trees, write-ahead logging, and concurrency control. This module covers the foundational concepts needed to understand how modern databases like Postgres and Redis handle persistent state.",
    tag: "#databases",
    tagColor: "primary",
    date: "Oct 24, 2024",
    dateISO: "2024-10-24",
    likes: 128,
    comments: 32,
    readTime: "8 min read",
    featured: true,
    body: [
      {
        type: "p",
        text: "When building a key-value store from scratch, the first challenge you encounter is deciding on the underlying data structure. A naive hashmap works for in-memory storage, but the moment you need persistence, you need something more sophisticated.",
      },
      {
        type: "p",
        text: "B-Trees are the workhorse of most database storage engines. Unlike binary trees, B-Trees are optimized for systems that read and write large blocks of data — which maps perfectly to how disks and SSDs operate.",
      },
      {
        type: "code",
        lang: "c",
        text: `typedef struct BTreeNode {
  int n;           /* number of keys */
  int keys[2*T-1]; /* keys array     */
  int leaf;        /* is leaf?       */
  struct BTreeNode *children[2*T];
} BTreeNode;

BTreeNode *btree_create() {
  BTreeNode *node = malloc(sizeof(BTreeNode));
  node->n    = 0;
  node->leaf = 1;
  return node;
}`,
      },
      {
        type: "p",
        text: "Write-ahead logging (WAL) is the second pillar. Before any data is written to the main database file, it's first recorded in a sequential log. If the process crashes mid-write, recovery replays the log to restore a consistent state.",
      },
    ],
  },
  {
    id: "2",
    title: "TCP Congestion Control Demystified",
    excerpt:
      "How does the internet avoid collapsing under its own weight? A deep dive into AIMD, slow start, and fast recovery mechanisms.",
    tag: "#networking",
    tagColor: "tertiary",
    date: "Oct 18, 2024",
    dateISO: "2024-10-18",
    likes: 45,
    comments: 8,
    readTime: "5 min read",
    featured: false,
    body: [
      {
        type: "p",
        text: "TCP's congestion control is one of the most elegant distributed algorithms ever designed. Without any central coordinator, millions of flows self-organize to share bandwidth fairly.",
      },
      {
        type: "p",
        text: "The core mechanism is Additive Increase / Multiplicative Decrease (AIMD). When the network is healthy, each sender slowly probes for more bandwidth. When congestion is detected (via packet loss), the sender immediately halves its rate.",
      },
    ],
  },
  {
    id: "3",
    title: "Visualizing Graph Traversal",
    excerpt:
      "Implementing DFS and BFS in Rust, and building a small WebAssembly module to visualize the pathfinding process in real-time.",
    tag: "#algorithms",
    tagColor: "secondary",
    date: "Oct 12, 2024",
    dateISO: "2024-10-12",
    likes: 89,
    comments: 14,
    readTime: "6 min read",
    featured: false,
    body: [
      {
        type: "p",
        text: "Graph traversal is one of the most fundamental algorithms in computer science, underpinning everything from social network analysis to GPS routing.",
      },
    ],
  },
  {
    id: "4",
    title: "Writing a Basic Bootloader",
    excerpt:
      "Switching from real mode to protected mode. A harrowing journey through x86 assembly and minimal hardware abstraction.",
    tag: "#os",
    tagColor: "error",
    date: "Oct 05, 2024",
    dateISO: "2024-10-05",
    likes: 210,
    comments: 42,
    readTime: "10 min read",
    featured: false,
    body: [
      {
        type: "p",
        text: "When the BIOS hands control to your bootloader, you're in a stripped-down world: 16-bit real mode, 640KB of addressable memory, and no operating system to save you.",
      },
    ],
  },
  {
    id: "5",
    title: "Understanding Raft Consensus",
    excerpt:
      "Breaking down the Raft paper into digestible chunks. Leader election, log replication, and handling network partitions.",
    tag: "#databases",
    tagColor: "primary",
    date: "Sep 28, 2024",
    dateISO: "2024-09-28",
    likes: 156,
    comments: 21,
    readTime: "7 min read",
    featured: false,
    body: [
      {
        type: "p",
        text: "Raft was designed to be understandable. Unlike Paxos, which is notoriously difficult to reason about, Raft decomposes consensus into three relatively independent sub-problems: leader election, log replication, and safety.",
      },
    ],
  },
];

export const comments = [
  {
    id: "c1",
    postId: "1",
    author: "Alex Mercer",
    initials: "AM",
    avatar: null,
    role: null,
    timestamp: "2 hours ago",
    text: "Great breakdown of the B-Tree structure. That tripped me up for hours when I first started. The WAL explanation is spot on too.",
    replies: [
      {
        id: "c1r1",
        author: "Samira Khan",
        initials: "SK",
        role: "Author",
        timestamp: "1 hour ago",
        text: "Glad it helped! Yes, WAL is practically a necessity for any serious storage engine.",
      },
    ],
  },
  {
    id: "c2",
    postId: "1",
    author: "Jordan Lee",
    initials: "JL",
    avatar: null,
    role: null,
    timestamp: "5 hours ago",
    text: "Have you considered using LSM-Trees instead of B-Trees? RocksDB takes that approach and gets incredible write throughput.",
    replies: [],
  },
];

export const adminPosts = [
  { id: "1", title: "Building a Key-Value Store in C from Scratch", module: "Databases", date: "Oct 24, 2024" },
  { id: "2", title: "TCP Congestion Control Demystified", module: "Networking", date: "Oct 18, 2024" },
  { id: "3", title: "Visualizing Graph Traversal", module: "Algorithms", date: "Oct 12, 2024" },
  { id: "4", title: "Writing a Basic Bootloader", module: "OS", date: "Oct 05, 2024" },
  { id: "5", title: "Understanding Raft Consensus", module: "Databases", date: "Sep 28, 2024" },
];
