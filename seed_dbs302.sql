-- ============================================================
-- DBS302 Module + Blog Posts Seed (Full Content)
-- Run in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- Clean up any previous seed posts for this module first
DELETE FROM public.posts WHERE module_id = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';

-- Ensure module exists
INSERT INTO public.modules (id, title, description)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'DBS302 NoSQL Database Management',
  'A semester-long learning log covering NoSQL fundamentals, Redis, MongoDB, and Apache Cassandra — written as I go through the course.'
)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- UNIT I
-- ============================================================
INSERT INTO public.posts (title, excerpt, tag, tag_color, read_time, module_id, body)
VALUES (
  'Unit I: So... Why Can''t We Just Use MySQL for Everything?',
  'When I first heard NoSQL, I thought it meant databases that don''t use SQL. Turns out it stands for Not Only SQL — and the more I dug into it, the more it made sense why the modern web can''t survive on relational databases alone.',
  '#databases',
  'primary',
  '7 min read',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '[
    {"type":"p","text":"Okay, I''ll be honest. When I first heard NoSQL, I thought it meant databases that literally don''t use SQL. Turns out that''s not quite right — it actually stands for Not Only SQL. Which, honestly, makes a lot more sense once you start using these things. This semester we kicked off with Unit I, and it was mostly conceptual groundwork. No hands-on yet, just theory. But good theory — the kind that makes you go: oh, so that''s why Netflix doesn''t go down every five minutes."},
    {"type":"h2","text":"What Even Is a NoSQL Database?"},
    {"type":"p","text":"A relational database (think MySQL, PostgreSQL) organizes everything into tables with rows and columns. You define your schema upfront, and your data better fit into it — or else. It''s strict, structured, and great for things like banking systems where consistency is non-negotiable. NoSQL databases throw that rulebook out the window. They''re built for flexible schemas, horizontal scaling, massive throughput, and unstructured or semi-structured data like JSON, blobs, graphs, and time-series."},
    {"type":"table","headers":["Feature","SQL (Relational)","NoSQL"],"rows":[["Schema","Fixed, predefined","Flexible / dynamic"],["Scaling","Vertical (bigger server)","Horizontal (more servers)"],["Data format","Tables and rows","Documents, key-value, graphs, columns"],["Transactions","Full ACID","Varies (eventual consistency)"],["Best for","Complex queries, financial data","Big data, real-time apps, IoT"]]},
    {"type":"h2","text":"The Four Types of NoSQL Databases"},
    {"type":"p","text":"This was the most interesting part of the lecture. NoSQL isn''t one thing — it''s a whole family of different database models, each optimized for a different problem."},
    {"type":"h3","text":"1. Key-Value Stores"},
    {"type":"p","text":"The simplest type. Think of it like a massive dictionary: you have a key and a value. That''s it. Super fast for lookups. Redis is the big one here — which we cover in Unit II."},
    {"type":"h3","text":"2. Document Databases"},
    {"type":"p","text":"Instead of rows, you store documents — usually JSON or BSON. Each document can have a different structure. MongoDB is the poster child. Great for content-heavy apps like CMSes or user profiles."},
    {"type":"h3","text":"3. Column-Family Stores"},
    {"type":"p","text":"This one tripped me up. It''s not the same as a relational table. Apache Cassandra stores data in wide rows optimized for queries you define upfront. Write-heavy workloads and time-series data love this model. Unit IV is all Cassandra."},
    {"type":"h3","text":"4. Graph Databases"},
    {"type":"p","text":"Data stored as nodes and edges — literally a graph. Perfect for social networks (who follows who?) or recommendation engines. Neo4j is the main player here."},
    {"type":"h3","text":"Bonus: Time-Series and Vector Databases"},
    {"type":"p","text":"The module also covered time-series databases (think sensor readings, stock prices — data naturally ordered by time) and vector databases (used heavily in AI for storing embeddings). We didn''t go deep here, but it''s wild how much variety exists in the NoSQL world."},
    {"type":"h2","text":"The CAP Theorem — The Most Important Triangle in Distributed Systems"},
    {"type":"p","text":"The CAP Theorem (proposed by Eric Brewer) says that in a distributed system, you can only ever guarantee two out of three properties: Consistency (every read gets the most recent write), Availability (every request gets a response, even if it''s not the latest data), and Partition Tolerance (the system keeps working even if network communication between nodes fails). The catch? In a real distributed system, network partitions WILL happen. So you can''t escape P. That means you''re really choosing between CP or AP."},
    {"type":"table","headers":["Database","CAP Type","Trade-off"],"rows":[["MongoDB","CP","Consistent, but may be unavailable during a partition"],["Cassandra","AP","Always available, but may return stale data"],["Redis","CP or AP","Depends on configuration"]]},
    {"type":"p","text":"This directly affects how you pick a database. If you''re building a payment system, you want CP — you''d rather the system goes down than process a duplicate transaction. If you''re building a social media feed, AP is fine — seeing a post 2 seconds late is not the end of the world."},
    {"type":"h2","text":"How Do You Even Choose a NoSQL Database?"},
    {"type":"p","text":"The module gave us a decision framework that I actually found useful:"},
    {"type":"ul","items":["What does your data look like? Structured? Hierarchical? Graph-like?","What are your access patterns? Read-heavy? Write-heavy? Real-time?","How much data are we talking? GBs? TBs? Petabytes?","What consistency do you need? Strict or eventual?","What''s your team''s tooling ecosystem? Node.js + MongoDB has great support via Mongoose, for example"]},
    {"type":"h2","text":"My Takeaway from Unit I"},
    {"type":"p","text":"Unit I is all theory — no commands, no configs — but it laid the foundation for everything that follows. The key things I''m carrying forward:"},
    {"type":"ul","items":["NoSQL does not mean no SQL — it means not only SQL","There''s no single best NoSQL database — it depends entirely on your use case","The CAP theorem is a real engineering constraint, not just exam material","Horizontal scaling is what makes NoSQL databases handle internet-scale traffic"]},
    {"type":"p","text":"Next up: Redis — and we actually get to type commands. Can''t wait."}
  ]'
);

-- ============================================================
-- UNIT II
-- ============================================================
INSERT INTO public.posts (title, excerpt, tag, tag_color, read_time, module_id, body)
VALUES (
  'Unit II: Redis — A Database That Lives Entirely in RAM (and I Love It)',
  'Coming off Unit I where everything was conceptual, Unit II finally got practical. Redis stores everything in memory, runs at microsecond speeds, and has more tricks up its sleeve than I expected.',
  '#databases',
  'primary',
  '9 min read',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '[
    {"type":"p","text":"Coming off Unit I where everything was conceptual, Unit II finally got practical. We spent a solid chunk of time on Redis, and I have to say — it''s one of the more satisfying databases I''ve worked with so far. Partly because it''s blazing fast, and partly because the commands just feel intuitive once you get going. The headline: Redis stores everything in memory (RAM). Not on disk. In RAM. That''s why it''s so fast — microsecond-level response times."},
    {"type":"h2","text":"What Is Redis and Why Does It Exist?"},
    {"type":"p","text":"Before Redis, if you wanted to cache something in your application, you''d roll your own solution or use something like Memcached. Redis came along and said: what if we gave you a proper data store with rich data types, persistence options, clustering, pub/sub, and more — all in-memory? Redis is used by basically everyone at scale — Twitter for timelines, GitHub for caching, Stack Overflow for session storage, gaming companies for leaderboards. It''s everywhere."},
    {"type":"h2","text":"The Redis Data Model"},
    {"type":"p","text":"Most people think of Redis as a simple key-value store: key → value. But the value can be one of several rich data types, each with its own set of specialized commands."},
    {"type":"h3","text":"Strings"},
    {"type":"p","text":"The most basic type. Can store text, numbers, serialized JSON — anything up to 512MB."},
    {"type":"code","lang":"bash","text":"SET username \"namgyel\"\nGET username         # → namgyel\nINCR visit_count     # atomic increment — great for counters"},
    {"type":"h3","text":"Lists"},
    {"type":"p","text":"Ordered sequences implemented as linked lists. Perfect for queues, activity feeds, recent items."},
    {"type":"code","lang":"bash","text":"LPUSH notifications \"new comment on your post\"\nLPUSH notifications \"someone liked your post\"\nLRANGE notifications 0 -1  # get all items"},
    {"type":"h3","text":"Sets"},
    {"type":"p","text":"Unordered collections of unique strings. Great for tags, memberships, or tracking who liked a post."},
    {"type":"code","lang":"bash","text":"SADD post:42:likes \"user_1\" \"user_2\" \"user_3\"\nSISMEMBER post:42:likes \"user_1\"   # → 1 (true)\nSCARD post:42:likes                # → 3 (count)"},
    {"type":"h3","text":"Hashes"},
    {"type":"p","text":"Key-value maps within a single Redis key. Think of it like a mini JSON object. Perfect for storing user profiles or session data."},
    {"type":"code","lang":"bash","text":"HSET user:101 name \"Namgyel\" email \"n@college.bt\" role \"student\"\nHGET user:101 email       # → n@college.bt\nHGETALL user:101          # → full object"},
    {"type":"h3","text":"Sorted Sets (ZSETs)"},
    {"type":"p","text":"Like sets, but every member has a score. Redis keeps them sorted by score automatically. This is the classic leaderboard data structure. The first time I understood sorted sets, I immediately thought — oh, so this is how game leaderboards work."},
    {"type":"code","lang":"bash","text":"ZADD leaderboard 1500 \"player_1\"\nZADD leaderboard 2300 \"player_2\"\nZADD leaderboard 900  \"player_3\"\nZREVRANGE leaderboard 0 9       # → top 10 players"},
    {"type":"h2","text":"The Cooler Stuff: Advanced Data Structures"},
    {"type":"p","text":"Beyond the core five, Redis has some genuinely clever additions. HyperLogLog estimates the count of unique items using very little memory — perfect for counting unique visitors without storing every user ID. It''s accurate to within 1% using just 12KB of memory. Bloom Filters answer the question: is this element in the set? No false negatives, small chance of false positives. Used for deduplication or checking if a user has already seen a notification. Geospatial Indexes let you store lat/long coordinates and query for everything within a radius. Redis handles all the math."},
    {"type":"h2","text":"Persistence — Wait, I Thought Redis Was In-Memory?"},
    {"type":"p","text":"It is. But Redis has two persistence mechanisms so you don''t lose everything on a restart. RDB (Redis Database Snapshots) takes a point-in-time snapshot at configured intervals and writes to disk — fast recovery, but you might lose the last few minutes of data if Redis crashes. AOF (Append-Only File) logs every write command, so you can reconstruct the full dataset on restart — much more durable, but slower. The hybrid approach uses both: RDB for fast restarts, AOF for durability. This is the production default."},
    {"type":"code","lang":"bash","text":"SET session:abc123 \"user_data\" EX 3600   # expires in 1 hour\nTTL session:abc123                        # → 3598 (seconds remaining)"},
    {"type":"h2","text":"Redis Clustering and High Availability"},
    {"type":"p","text":"Redis Sentinel monitors your Redis instances and automatically promotes a replica to primary if the main one goes down — it''s the failover manager. Redis Cluster splits your data across multiple nodes using hash slots (16,384 of them), allowing horizontal scaling when your data gets too large for one machine."},
    {"type":"h2","text":"Performance Tips We Covered"},
    {"type":"ul","items":["Pipelining — batch multiple commands into a single network round-trip instead of sending them one by one. Huge performance win.","Eviction Policies — when Redis runs out of memory, it needs to decide what to drop. The most common policy is allkeys-lru (drop the least recently used key).","TTL (Time To Live) — set an expiry on any key. Redis deletes it automatically. Essential for caches so they don''t grow forever."]},
    {"type":"h2","text":"Security Considerations"},
    {"type":"ul","items":["Always set a password on your Redis instance with requirepass","Use ACLs (Access Control Lists) in Redis 6+ to limit what each user can do","Never expose Redis directly to the internet — it has no auth by default","Enable TLS if Redis is talking across a network"]},
    {"type":"p","text":"The number of exposed Redis instances on the internet with no auth is genuinely scary. We got shown a brief demo of how quickly you can find them. Lesson learned."},
    {"type":"h2","text":"My Honest Thoughts on Redis"},
    {"type":"p","text":"Redis is genuinely fun to work with. The CLI is clean, the commands make sense, and the performance is ridiculous — we benchmarked it in the lab and got over 100,000 operations per second on a basic laptop setup. The mental model shift is: don''t think of Redis as your main database. Think of it as a high-speed layer that sits in front of your main database. Cache the hot stuff. Store sessions. Build leaderboards. Run pub/sub. But don''t put your critical business data exclusively in Redis unless you''ve really thought through your persistence strategy. Next unit: MongoDB — which is where we go from key-value pairs to full document storage."}
  ]'
);

-- ============================================================
-- UNIT III
-- ============================================================
INSERT INTO public.posts (title, excerpt, tag, tag_color, read_time, module_id, body)
VALUES (
  'Unit III: MongoDB — When Your Data Refuses to Fit in a Table',
  'If Redis is the speed demon, MongoDB is the pragmatist. It''s probably the NoSQL database you''re most likely to encounter in a real job as a web developer — flexible, well-tooled, and surprisingly gentle to learn if you already know JSON.',
  '#databases',
  'tertiary',
  '8 min read',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '[
    {"type":"p","text":"If Redis is the speed demon, MongoDB is the pragmatist. It''s probably the NoSQL database you''re most likely to encounter in a real job as a web developer — and for good reason. It''s flexible, has excellent tooling, and the learning curve is surprisingly gentle if you already know JSON. Unit III was the heaviest in terms of content. We covered architecture, the data model, full CRUD operations, the aggregation framework, transactions, and scaling. A lot to unpack — but by the end of it, I could actually build something real with it."},
    {"type":"h2","text":"The Core Idea: Documents Instead of Rows"},
    {"type":"p","text":"In SQL, you have tables with rows. In MongoDB, you have collections with documents. A document is just a JSON object (technically BSON — Binary JSON, which adds extra types like dates and binary data). The document approach means related data lives together. No joins needed. That''s the whole philosophy — store what you query together, together."},
    {"type":"code","lang":"json","text":"{\n  \"_id\": \"64a7f...\",\n  \"name\": \"Namgyel\",\n  \"email\": \"n@college.bt\",\n  \"address\": {\n    \"city\": \"Thimphu\",\n    \"country\": \"Bhutan\"\n  },\n  \"courses\": [\"NoSQL Databases\", \"Operating Systems\"]\n}"},
    {"type":"h2","text":"MongoDB Architecture"},
    {"type":"p","text":"Three key processes power a MongoDB deployment. mongod is the main database server — handles all storage, queries, and replication. mongos is the query router, only relevant in sharded setups. Config Servers store metadata about the cluster. The default storage engine is WiredTiger, which gives you document-level concurrency (two operations on different documents don''t block each other), compression, and ACID transactions at the document level."},
    {"type":"h2","text":"CRUD in MongoDB"},
    {"type":"h3","text":"Create"},
    {"type":"code","lang":"javascript","text":"// Insert one\ndb.posts.insertOne({\n  title: \"What I learned about Redis\",\n  module: \"databases\",\n  content: \"Redis is fast because...\",\n  createdAt: new Date(),\n  likes: 0\n})\n\n// Insert many\ndb.posts.insertMany([\n  { title: \"TCP Congestion Control\", module: \"networking\" },\n  { title: \"Graph Traversal in Rust\", module: \"algorithms\" }\n])"},
    {"type":"h3","text":"Read"},
    {"type":"code","lang":"javascript","text":"// Find all posts in the databases module\ndb.posts.find({ module: \"databases\" })\n\n// Find one with projection (only return title and date)\ndb.posts.findOne(\n  { module: \"networking\" },\n  { title: 1, createdAt: 1, _id: 0 }\n)"},
    {"type":"h3","text":"Update"},
    {"type":"code","lang":"javascript","text":"// Increment likes on a post\ndb.posts.updateOne(\n  { title: \"What I learned about Redis\" },\n  { $inc: { likes: 1 } }\n)\n\n// Add a tag to all networking posts\ndb.posts.updateMany(\n  { module: \"networking\" },\n  { $push: { tags: \"semester-2\" } }\n)"},
    {"type":"h3","text":"Delete"},
    {"type":"code","lang":"javascript","text":"db.posts.deleteOne({ title: \"old draft\" })\ndb.posts.deleteMany({ published: false })"},
    {"type":"h2","text":"Query Operators — The Real Power"},
    {"type":"code","lang":"javascript","text":"// Posts with more than 100 likes\ndb.posts.find({ likes: { $gt: 100 } })\n\n// Posts in either databases or algorithms\ndb.posts.find({ module: { $in: [\"databases\", \"algorithms\"] } })\n\n// Text search (requires a text index)\ndb.posts.find({ $text: { $search: \"redis caching\" } })"},
    {"type":"h2","text":"The Aggregation Framework"},
    {"type":"p","text":"This is MongoDB''s version of GROUP BY, JOIN, and HAVING — but way more powerful. It works as a pipeline of stages that transform your data. This is genuinely useful — for this blog project, I used aggregation to get the most liked post per module in a single query. Much cleaner than doing it in application code."},
    {"type":"code","lang":"javascript","text":"db.posts.aggregate([\n  // Stage 1: filter\n  { $match: { module: \"databases\" } },\n\n  // Stage 2: group and count\n  { $group: {\n    _id: \"$module\",\n    totalLikes: { $sum: \"$likes\" },\n    postCount: { $count: {} }\n  }},\n\n  // Stage 3: sort by likes descending\n  { $sort: { totalLikes: -1 } }\n])"},
    {"type":"h2","text":"Indexes — Don''t Skip This"},
    {"type":"p","text":"Without indexes, every query scans every document. That''s fine at 100 documents, catastrophic at 10 million. The module emphasized: design your indexes around your queries, not your data. This is a big mental shift from SQL."},
    {"type":"code","lang":"javascript","text":"// Single-field index\ndb.posts.createIndex({ module: 1 })\n\n// Compound index (module + date)\ndb.posts.createIndex({ module: 1, createdAt: -1 })\n\n// Text index for full-text search\ndb.posts.createIndex({ title: \"text\", content: \"text\" })"},
    {"type":"h2","text":"Transactions — Yes, MongoDB Has Them"},
    {"type":"p","text":"Pre-2018, MongoDB didn''t support multi-document transactions. People complained loudly. Then version 4.0 landed with full multi-document ACID transactions. That said, the module noted: if you need lots of transactions, you might be over-relying on MongoDB. The document model is designed so that related data lives in one document — so you often don''t need cross-document transactions if you''ve modelled well."},
    {"type":"code","lang":"javascript","text":"const session = client.startSession()\nsession.startTransaction()\ntry {\n  await db.posts.insertOne({ title: \"new post\" }, { session })\n  await db.users.updateOne(\n    { _id: userId },\n    { $inc: { postCount: 1 } },\n    { session }\n  )\n  await session.commitTransaction()\n} catch (err) {\n  await session.abortTransaction()\n}"},
    {"type":"h2","text":"Scaling MongoDB"},
    {"type":"p","text":"Replication uses a replica set — one primary handles writes, multiple secondaries handle reads and act as failover. If the primary dies, an election happens and a secondary gets promoted automatically. Zero downtime. Sharding splits data across multiple servers based on a shard key. Choosing the right shard key is critical and hard to change later — a bad one creates hot spots where all traffic hits one shard."},
    {"type":"h2","text":"MongoDB Atlas and the Ecosystem"},
    {"type":"ul","items":["MongoDB Atlas — managed MongoDB in the cloud (AWS/GCP/Azure). Free tier available. This is what I''m using for my blog project instead of self-hosting.","Compass — GUI for browsing and querying your database. Incredibly useful when debugging data issues.","Mongoose — the ODM for Node.js. Adds schema validation, middleware hooks, and a cleaner API on top of the raw MongoDB driver."]},
    {"type":"h2","text":"My Thoughts on MongoDB"},
    {"type":"p","text":"MongoDB is legitimately good for a lot of use cases — content management, user profiles, product catalogs, anything where your schema evolves quickly. The gotchas: don''t let schemaless make you lazy. Your application still needs consistent data — enforce it at the application level with Mongoose schemas or MongoDB schema validation. Also, learn indexing properly early. I didn''t, and my first aggregation query on a large dataset took 4 seconds. After adding a compound index it was under 10ms. Next up: Apache Cassandra — which is a completely different beast."}
  ]'
);

-- ============================================================
-- UNIT IV
-- ============================================================
INSERT INTO public.posts (title, excerpt, tag, tag_color, read_time, module_id, body)
VALUES (
  'Unit IV: Apache Cassandra — The Database That Has No Master (and Doesn''t Need One)',
  'Cassandra was the unit I was most intimidated by going in. The data modelling philosophy is basically backwards from everything I knew. But once the mental model clicked — it''s genuinely beautiful engineering.',
  '#databases',
  'secondary',
  '10 min read',
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '[
    {"type":"p","text":"Cassandra was the unit I was most intimidated by going in. The terminology is different, the data modelling philosophy is basically backwards from everything I knew, and the architecture looks like something from a distributed systems textbook. By the end of it though? I think Cassandra is one of the most elegant pieces of engineering I''ve studied. It''s not easy — but once the mental model clicks, it''s beautiful."},
    {"type":"h2","text":"The Elevator Pitch"},
    {"type":"p","text":"Cassandra in one sentence: a distributed, decentralized, wide-column NoSQL database that prioritizes availability and partition tolerance over strict consistency. The companies using it tell you everything: Apple (over 75,000 Cassandra nodes), Netflix, Instagram, Uber, Discord. These aren''t small deployments — they''re handling billions of writes per day. Three reasons keep coming up: write-heavy workloads (Cassandra can handle millions of writes per second), geographic distribution (built from the ground up for multi-region), and true high availability (no single point of failure, ever)."},
    {"type":"h2","text":"The Architecture: Nodes in a Ring"},
    {"type":"p","text":"There is no master node. No leader. No primary. Every node in a Cassandra cluster is equal — a peer-to-peer architecture. Here''s how data distribution works: you write a record with a partition key (e.g., a user ID), Cassandra runs that key through a hash function using consistent hashing, the hash maps to a position on the token ring, the node responsible for that token range stores the data, and the data is replicated to the next N nodes on the ring where N is your replication factor."},
    {"type":"p","text":"The beauty of this: when you add a new node, it only takes over a portion of data from its neighbors. No reshuffling everything. This is elastic scalability — you can literally add nodes to a live cluster with zero downtime."},
    {"type":"h3","text":"Virtual Nodes (vnodes)"},
    {"type":"p","text":"Rather than each physical node owning one big section of the ring, modern Cassandra assigns each node multiple smaller token ranges (typically 256). These are called virtual nodes or vnodes. This means data is more evenly distributed, and when a node dies, its load is spread across many other nodes rather than dumped entirely on one neighbour."},
    {"type":"h2","text":"The Gossip Protocol — How Nodes Talk to Each Other"},
    {"type":"p","text":"With no central coordinator, how does every node know what every other node is doing? Gossip. Literally called the gossip protocol. Every second, each node randomly reaches out to 1-3 other nodes and shares state information — which nodes are up, which are down, what their load is. This information propagates through the cluster exponentially. Within seconds, every node has an up-to-date view of the entire cluster without any central registry. This is also how Cassandra does failure detection — if a node stops gossiping, others notice quickly and mark it as down."},
    {"type":"h2","text":"The Data Model — This Is Different, Pay Attention"},
    {"type":"p","text":"This was the hardest part of the unit. Here is the key rule the module hammered into us: in Cassandra, you design your data model around your queries, not your data relationships. In SQL: design your schema for the data, then write queries. In Cassandra: decide what queries you need first, then design your tables around those queries."},
    {"type":"p","text":"Let''s say I have blog posts and need two queries: get all posts for a given module, and get a single post by ID. In SQL, one table handles both. In Cassandra, I need two separate tables — one optimised for each query. Yes, you duplicate data. This feels wrong coming from SQL where normalisation is law. In Cassandra, duplication is normal and expected. Disk is cheap; joins are expensive (Cassandra doesn''t do joins at all)."},
    {"type":"code","lang":"sql","text":"-- Table for query 1: get posts by module\nCREATE TABLE posts_by_module (\n  module TEXT,\n  created_at TIMESTAMP,\n  post_id UUID,\n  title TEXT,\n  content TEXT,\n  PRIMARY KEY (module, created_at)\n) WITH CLUSTERING ORDER BY (created_at DESC);\n\n-- Table for query 2: get post by ID\nCREATE TABLE posts_by_id (\n  post_id UUID PRIMARY KEY,\n  title TEXT,\n  content TEXT,\n  module TEXT,\n  created_at TIMESTAMP\n);"},
    {"type":"h2","text":"CQL — Cassandra Query Language"},
    {"type":"p","text":"Cassandra has its own query language, CQL, which looks a lot like SQL. But don''t be fooled by the familiar syntax — CQL has strict limitations by design: no joins ever, no WHERE on non-partition-key columns unless there''s an index, and limited aggregations without allowing filtering. Every limitation exists to ensure queries are fast even at massive scale."},
    {"type":"code","lang":"sql","text":"-- Create a keyspace\nCREATE KEYSPACE blog\n  WITH replication = {''class'': ''SimpleStrategy'', ''replication_factor'': 3};\n\n-- Insert a post\nINSERT INTO posts_by_module (module, created_at, post_id, title)\nVALUES (''databases'', toTimestamp(now()), uuid(), ''Redis Deep Dive'');\n\n-- Read posts from a module\nSELECT * FROM posts_by_module\nWHERE module = ''databases''\nORDER BY created_at DESC\nLIMIT 10;"},
    {"type":"h2","text":"Consistency — The Tuneable Part"},
    {"type":"p","text":"Remember from Unit I how Cassandra is an AP database in CAP theorem terms? Here''s where it gets nuanced. Cassandra lets you choose your consistency level per query. The sweet spot for most production use cases is QUORUM for writes and LOCAL_QUORUM for reads."},
    {"type":"table","headers":["Consistency Level","Meaning"],"rows":[["ONE","Only 1 replica needs to respond. Fastest, least consistent."],["QUORUM","Majority of replicas must respond. Balanced."],["ALL","All replicas must respond. Slowest, most consistent."],["LOCAL_QUORUM","Quorum within the local data centre. Good for multi-region."]]},
    {"type":"h2","text":"The Write and Read Path"},
    {"type":"h3","text":"Write Path"},
    {"type":"ul","items":["Write is logged to the Commit Log (for durability)","Data is written to a Memtable (in-memory write buffer)","When the Memtable fills up, it is flushed to disk as an SSTable (Sorted String Table)","SSTables are immutable — once written, never modified"]},
    {"type":"h3","text":"Read Path"},
    {"type":"ul","items":["Check the Memtable first (most recent writes)","Check the Row Cache (if enabled)","Check Bloom Filters — a probabilistic check to avoid unnecessary disk reads","Read from the relevant SSTables on disk"]},
    {"type":"h3","text":"Compaction"},
    {"type":"p","text":"Over time, SSTables accumulate (updates and deletes create new versions, not overwrites). Compaction is a background process that merges SSTables, removes deleted data marked with tombstones, and keeps reads efficient. This is a critical background operation that you need to monitor in production."},
    {"type":"h2","text":"Hinted Handoff and Anti-Entropy"},
    {"type":"p","text":"If a node is temporarily down during a write, the coordinator node stores a hint — essentially a note saying: when this node comes back, send it this write. When the node recovers, the hints are replayed. Anti-Entropy Repair is a scheduled process that compares data across replicas using Merkle trees and syncs any divergence. Important to run regularly in production to prevent data inconsistency from accumulating."},
    {"type":"h2","text":"Installing and Getting Started"},
    {"type":"p","text":"We used Docker for the lab, which made it painless:"},
    {"type":"code","lang":"bash","text":"# Start a Cassandra node\ndocker run --name cassandra-lab -d cassandra:latest\n\n# Open CQL shell\ndocker exec -it cassandra-lab cqlsh"},
    {"type":"p","text":"Then you''re in the CQL shell and can start creating keyspaces and tables. The initial startup takes a minute — Cassandra has to join the ring even if it''s a ring of one."},
    {"type":"h2","text":"My Honest Reaction to Cassandra"},
    {"type":"p","text":"The learning curve is steep. The data modelling approach takes time to internalize — I kept wanting to normalize things and add foreign keys that don''t exist here. But once it clicked, I genuinely appreciate what Cassandra achieves. No single point of failure. Predictable latency even at massive scale. Multi-datacenter replication built in. These aren''t features bolted on — they''re fundamental to the architecture."},
    {"type":"p","text":"Would I use it for my blog project? Absolutely not — it''s overkill. Cassandra is for when you''re Netflix, not for when you''re one CS student posting about what they learned in class. But understanding it makes me a better engineer, because now I know why certain systems are designed the way they are. And that''s what this blog is for. A full semester of NoSQL — Redis, MongoDB, Cassandra. Each one taught me that there''s no universal best database. The best database is the one that fits the shape of your problem."}
  ]'
);
