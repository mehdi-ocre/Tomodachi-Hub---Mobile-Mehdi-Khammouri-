const { useMemo, useState, useEffect } = React;

const TABS = {
  feed: "feed",
  explore: "explore",
  messages: "messages",
  profile: "profile",
};

const CURRENT_USER_ID = 1;

const COUNTRY_OPTIONS = [
  "Tunisia",
  "Japan",
  "United States",
  "Canada",
  "France",
  "Brazil",
  "Mexico",
  "South Korea",
  "United Kingdom",
  "Scotland",
];

const USERS = [
  {
    id: 1,
    name: "Mehdi",
    handle: "@mehdi",
    bio: "Shares Mii designs, weird moments, and Tomodachi Life clips.",
    city: "Tunisia",
    followers: 128,
    following: 64,
    avatarText: "M",
    accent: "sun",
  },
  {
    id: 2,
    name: "Lauren",
    handle: "@LaurenZside",
    bio: "Chaos, laughs, and very suspicious in-game husbands.",
    city: "USA",
    followers: 93,
    following: 110,
    avatarText: "L",
    accent: "rose",
    avatarPreview: "./lauren.jpg",
  },
  {
    id: 3,
    name: "NobodyAsked",
    handle: "@nopenopenope",
    bio: "Idk",
    city: "Canada",
    followers: 75,
    following: 43,
    avatarText: "N",
    accent: "mint",
    avatarPreview: "./nobodyasked.jpg",
  },
  {
    id: 4,
    name: "iris",
    handle: "@hibiwinky",
    bio: "Creative Mii artist",
    city: "Scotland",
    followers: 142,
    following: 76,
    avatarText: "i",
    accent: "violet",
    avatarPreview: "./iris.jpg",
  },
  {
    id: 5,
    name: "pirate",
    handle: "@piracyrocks",
    bio: "Adventure seeker",
    city: "Caribbean",
    followers: 203,
    following: 102,
    avatarText: "p",
    accent: "ocean",
    avatarPreview: "./pirate.jpg",
  },
  {
    id: 6,
    name: "shoe",
    handle: "@shoe2duck",
    bio: "Duck enthusiast",
    city: "Tunisia",
    followers: 87,
    following: 134,
    avatarText: "s",
    accent: "amber",
    avatarPreview: "./shoe.jpg",
  },
];

const INITIAL_POSTS = [
  {
    id: 1,
    userId: 1,
    text: "GUESS WHO I MADE AAAAAA",
    likes: 24,
    commentsCount: 4,
    createdAt: "2h ago",
    media: [{ type: "image", src: "./hq720 (4).jpg" }],
  },
  {
    id: 2,
    userId: 2,
    text: "My husband is cheating on me in-game.",
    likes: 41,
    commentsCount: 8,
    createdAt: "5h ago",
    media: [{ type: "video", src: "./ScreenRecording_04-26-2026 18-43-34_1.mov" }],
  },
  {
    id: 3,
    userId: 3,
    text: "This game is slightly cursed.",
    likes: 15,
    commentsCount: 2,
    createdAt: "1d ago",
    media: [],
  },
  {
    id: 4,
    userId: 4,
    text: "I'm a diva.",
    likes: 52,
    commentsCount: 1,
    createdAt: "3h ago",
    media: [],
  },
  {
    id: 5,
    userId: 6,
    text: "fyhiuojezgfzefhiofezhfeohzfzhefo",
    likes: 8,
    commentsCount: 1,
    createdAt: "30m ago",
    media: [],
  },
];

const INITIAL_COMMENTS = {
  1: [
    { id: 11, user: "Lauren", text: "This design is actually really good." },
    { id: 12, user: "NobodyAsked", text: "This is so accurate, not that I care though." },
  ],
  2: [{ id: 21, user: "Mehdi", text: "This clip is unreasonably funny." }],
  3: [{ id: 31, user: "Lauren", text: "Cursed is exactly the right word." }],
  4: [{ id: 41, user: "Lauren", text: "period." }],
  5: [{ id: 51, user: "NobodyAsked", text: "dude what?" }],
};

const INITIAL_DMS = {
  2: [
    { from: "Lauren", text: "Hey, can you send me the Mii code?", me: false },
    { from: "Mehdi", text: "Sure, I will post it later today.", me: true },
  ],
  3: [{ from: "NobodyAsked", text: "That profile edit is clean.", me: false }],
  4: [{ from: "iris", text: "Your last clip was hilarious.", me: false }],
};

const TRENDING = [
  "#MiiDesigns",
  "#TomodachiLife",
  "#MiiCreator",
  "#MiiCodes",
  "#MiiParty",
  "#TomodachiCommunity",
  "#MiiArt",
  "#FunnyClips",
];

function App() {
  const [tab, setTab] = useState(TABS.feed);
  const [selectedProfileId, setSelectedProfileId] = useState(CURRENT_USER_ID);
  const [activeThreadId, setActiveThreadId] = useState(2);
  const [users, setUsers] = useState(USERS);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [dms, setDms] = useState(INITIAL_DMS);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showDmModal, setShowDmModal] = useState(false);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [messageDraft, setMessageDraft] = useState("");
  const [postDraft, setPostDraft] = useState({ text: "", media: [] });
  const [profileDraft, setProfileDraft] = useState({
    name: "Mehdi",
    handle: "@mehdi",
    bio: "Shares Mii designs, weird moments, and Tomodachi Life clips.",
    city: "Tunisia",
    avatarText: "M",
    avatarPreview: "",
  });
  const [mobileDetected, setMobileDetected] = useState(window.innerWidth <= 860);

  useEffect(() => {
    const onResize = () => setMobileDetected(window.innerWidth <= 860);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const currentUser = useMemo(
    () => users.find((u) => u.id === CURRENT_USER_ID) || users[0],
    [users]
  );

  const viewedProfile = useMemo(
    () => users.find((u) => u.id === selectedProfileId) || users[0],
    [selectedProfileId, users]
  );

  const threadUser = useMemo(
    () => users.find((u) => u.id === activeThreadId) || users[1],
    [activeThreadId, users]
  );

  const selectedUserPosts = useMemo(
    () => posts.filter((post) => post.userId === selectedProfileId),
    [posts, selectedProfileId]
  );

  function openProfile(userId) {
    setSelectedProfileId(userId);
    setTab(TABS.profile);
  }

  function likePost(postId) {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, likes: post.likes + 1 } : post))
    );
  }

  function addComment(postId) {
    const text = (commentDrafts[postId] || "").trim();
    if (!text) return;

    setComments((prev) => ({
      ...prev,
      [postId]: [
        ...(prev[postId] || []),
        { id: Date.now(), user: currentUser.name, text },
      ],
    }));

    setCommentDrafts((prev) => ({ ...prev, [postId]: "" }));
  }

  function createPost() {
    const text = postDraft.text.trim();
    if (!text && postDraft.media.length === 0) return;

    setPosts((prev) => [
      {
        id: Date.now(),
        userId: CURRENT_USER_ID,
        text,
        likes: 0,
        commentsCount: 0,
        createdAt: "just now",
        media: postDraft.media,
      },
      ...prev,
    ]);

    setPostDraft({ text: "", media: [] });
    setShowPostModal(false);
    setTab(TABS.feed);
  }

  function addDraftMedia(fileList) {
    if (!fileList?.length) return;

    const files = Array.from(fileList).slice(0, 10).map((file) => ({
      type: file.type.startsWith("video/") ? "video" : "image",
      src: URL.createObjectURL(file),
    }));

    setPostDraft((prev) => ({ ...prev, media: files }));
  }

  function updateAvatarPreview(file) {
    if (!file) return;
    setProfileDraft((prev) => ({ ...prev, avatarPreview: URL.createObjectURL(file) }));
  }

  function saveProfile() {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === CURRENT_USER_ID
          ? {
              ...user,
              name: profileDraft.name,
              handle: profileDraft.handle,
              bio: profileDraft.bio,
              city: profileDraft.city,
              avatarText: profileDraft.name.trim()?.[0]?.toUpperCase() || user.avatarText,
              avatarPreview: profileDraft.avatarPreview || user.avatarPreview || "",
            }
          : user
      )
    );
    setShowProfileModal(false);
  }

  function sendMessage() {
    const text = messageDraft.trim();
    if (!text) return;

    setDms((prev) => ({
      ...prev,
      [activeThreadId]: [
        ...(prev[activeThreadId] || []),
        { from: currentUser.name, text, me: true },
      ],
    }));

    setMessageDraft("");
  }

  const shellClass = mobileDetected ? "app-shell mobile" : "app-shell desktop";

  return (
    <div className={shellClass}>
      <div className="phone-frame">
        <header className="app-header">
          <div className="brand">
            <div className="brand-mark">T</div>
            <div>
              <h1>Tomodachi Hub</h1>
              <p>Share Mii designs, funny clips, and custom creations</p>
            </div>
          </div>
          <button className="icon-button" onClick={() => setShowPostModal(true)} aria-label="Create post">
            ＋
          </button>
        </header>

        <main className="app-body">
          {tab === TABS.feed && (
            <FeedScreen
              currentUser={currentUser}
              posts={posts}
              users={users}
              comments={comments}
              commentDrafts={commentDrafts}
              onCommentDraftChange={(postId, text) =>
                setCommentDrafts((prev) => ({ ...prev, [postId]: text }))
              }
              onLike={likePost}
              onComment={addComment}
              onCreatePost={() => setShowPostModal(true)}
              onEditProfile={() => {
                setProfileDraft({
                  name: currentUser.name,
                  handle: currentUser.handle,
                  bio: currentUser.bio,
                  city: currentUser.city,
                  avatarText: currentUser.avatarText,
                  avatarPreview: currentUser.avatarPreview || "",
                });
                setShowProfileModal(true);
              }}
              onOpenProfile={openProfile}
              onMessage={(userId) => {
                setActiveThreadId(userId);
                setShowDmModal(true);
              }}
              onSelectTrending={() => setTab(TABS.explore)}
            />
          )}

          {tab === TABS.explore && (
            <ExploreScreen
              users={users}
              trending={TRENDING}
              onOpenProfile={openProfile}
            />
          )}

          {tab === TABS.messages && (
            <MessagesScreen
              users={users.filter((u) => u.id !== CURRENT_USER_ID)}
              threadUser={threadUser}
              activeThreadId={activeThreadId}
              dms={dms}
              messageDraft={messageDraft}
              onPickThread={(id) => setActiveThreadId(id)}
              onDraftChange={setMessageDraft}
              onSend={sendMessage}
              onOpenProfile={openProfile}
            />
          )}

          {tab === TABS.profile && (
            <ProfileScreen
              users={users}
              viewedProfile={viewedProfile}
              posts={posts}
              comments={comments}
              onEditOwnProfile={() => {
                setProfileDraft({
                  name: currentUser.name,
                  handle: currentUser.handle,
                  bio: currentUser.bio,
                  city: currentUser.city,
                  avatarText: currentUser.avatarText,
                  avatarPreview: currentUser.avatarPreview || "",
                });
                setShowProfileModal(true);
              }}
              onOpenProfile={openProfile}
              onLike={likePost}
              onComment={addComment}
              commentDrafts={commentDrafts}
              onCommentDraftChange={(postId, text) =>
                setCommentDrafts((prev) => ({ ...prev, [postId]: text }))
              }
              onMessage={(userId) => {
                setActiveThreadId(userId);
                setShowDmModal(true);
              }}
              selectedUserPosts={selectedUserPosts}
              isOwnProfile={viewedProfile.id === CURRENT_USER_ID}
            />
          )}
        </main>

        <BottomNav tab={tab} onChange={setTab} />
      </div>

      {showPostModal && (
        <Modal title="Create post" subtitle="Add text and up to 10 media items." onClose={() => setShowPostModal(false)}>
          <label>Post text</label>
          <textarea
            placeholder="Share a Mii design, a funny clip, or a custom creation..."
            value={postDraft.text}
            onChange={(e) => setPostDraft((prev) => ({ ...prev, text: e.target.value }))}
          />
          <label>Media</label>
          <input type="file" accept="image/*,video/*" multiple onChange={(e) => addDraftMedia(e.target.files)} />

          {postDraft.media.length > 0 && (
            <div className="media-grid preview-grid">
              {postDraft.media.map((item, index) =>
                item.type === "video" ? (
                  <video key={index} src={item.src} controls />
                ) : (
                  <img key={index} src={item.src} alt="Preview" />
                )
              )}
            </div>
          )}

          <div className="modal-actions">
            <button className="primary" onClick={createPost}>Publish</button>
            <button className="secondary" onClick={() => setShowPostModal(false)}>Cancel</button>
          </div>
        </Modal>
      )}

      {showProfileModal && (
        <Modal title="Edit profile" subtitle="Update your profile for this demo session." onClose={() => setShowProfileModal(false)}>
          <label>Name</label>
          <input
            value={profileDraft.name}
            onChange={(e) => setProfileDraft((prev) => ({ ...prev, name: e.target.value }))}
          />

          <label>Handle</label>
          <input
            value={profileDraft.handle}
            onChange={(e) => setProfileDraft((prev) => ({ ...prev, handle: e.target.value }))}
          />

          <label>Country</label>
          <select
            value={profileDraft.city}
            onChange={(e) => setProfileDraft((prev) => ({ ...prev, city: e.target.value }))}
          >
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>

          <label>Bio</label>
          <textarea
            value={profileDraft.bio}
            onChange={(e) => setProfileDraft((prev) => ({ ...prev, bio: e.target.value }))}
          />

          <label>Avatar image</label>
          <input type="file" accept="image/*" onChange={(e) => updateAvatarPreview(e.target.files?.[0])} />

          <div className="modal-actions">
            <button className="primary" onClick={saveProfile}>Save</button>
            <button className="secondary" onClick={() => setShowProfileModal(false)}>Cancel</button>
          </div>
        </Modal>
      )}

      {showDmModal && (
        <Modal title={`Message ${threadUser.name}`} subtitle="Chat inside the app." onClose={() => setShowDmModal(false)}>
          <div className="thread-list compact-thread">
            {(dms[activeThreadId] || []).map((message, index) => (
              <div key={index} className={`message-bubble ${message.me ? "me" : "them"}`}>
                <strong>{message.me ? "You" : message.from}</strong>
                <span>{message.text}</span>
              </div>
            ))}
          </div>

          <textarea
            placeholder="Write a message..."
            value={messageDraft}
            onChange={(e) => setMessageDraft(e.target.value)}
          />

          <div className="modal-actions">
            <button className="primary" onClick={sendMessage}>Send</button>
            <button className="secondary" onClick={() => setShowDmModal(false)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function FeedScreen({
  currentUser,
  posts,
  users,
  comments,
  commentDrafts,
  onCommentDraftChange,
  onLike,
  onComment,
  onCreatePost,
  onEditProfile,
  onOpenProfile,
  onMessage,
  onSelectTrending,
}) {
  return (
    <div className="screen stack-gap">
      <section className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow">Your feed</span>
          <h2>Post, react, and message from one small app.</h2>
          <p>Built for a mobile-style experience with React and local demo data.</p>
        </div>
        <div className="hero-actions">
          <button className="primary" onClick={onCreatePost}>New post</button>
          <button className="secondary" onClick={onEditProfile}>Edit profile</button>
        </div>
      </section>

      <section className="story-strip">
        {users.map((user) => (
          <button key={user.id} className="story-chip" onClick={() => onOpenProfile(user.id)}>
            <Avatar user={user} size="md" />
            <span>{user.name}</span>
          </button>
        ))}
      </section>

      <section className="section-block">
        <SectionHeader title="Trending" subtitle="Tap a tag to explore" />
        <div className="tag-cloud">
          {TRENDING.slice(0, 6).map((tag) => (
            <button key={tag} className="tag-pill" onClick={onSelectTrending}>{tag}</button>
          ))}
        </div>
      </section>

      <section className="post-list">
        {posts.map((post) => {
          const author = users.find((u) => u.id === post.userId);
          return (
            <PostCard
              key={post.id}
              author={author}
              post={post}
              comments={comments[post.id] || []}
              commentDraft={commentDrafts[post.id] || ""}
              onCommentDraftChange={(text) => onCommentDraftChange(post.id, text)}
              onLike={() => onLike(post.id)}
              onComment={() => onComment(post.id)}
              onOpenProfile={() => author && onOpenProfile(author.id)}
              onMessage={() => author && onMessage(author.id)}
            />
          );
        })}
      </section>
    </div>
  );
}

function ExploreScreen({ users, trending, onOpenProfile }) {
  return (
    <div className="screen stack-gap">
      <SectionHeader title="Explore" subtitle="Find people and tags" />

      <section className="section-block">
        <div className="tag-cloud">
          {trending.map((tag) => (
            <span key={tag} className="tag-pill static">{tag}</span>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeader title="People" subtitle="Open a profile" />
        <div className="people-grid">
          {users.map((user) => (
            <button key={user.id} className="person-card" onClick={() => onOpenProfile(user.id)}>
              <Avatar user={user} size="lg" />
              <strong>{user.name}</strong>
              <span>{user.handle}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function MessagesScreen({
  users,
  threadUser,
  activeThreadId,
  dms,
  messageDraft,
  onPickThread,
  onDraftChange,
  onSend,
  onOpenProfile,
}) {
  return (
    <div className="screen stack-gap">
      <SectionHeader title="Messages" subtitle="Pick a chat and reply" />

      <section className="thread-switcher">
        {users.map((user) => (
          <button
            key={user.id}
            className={`thread-pill ${activeThreadId === user.id ? "active" : ""}`}
            onClick={() => onPickThread(user.id)}
          >
            <Avatar user={user} size="sm" />
            <span>{user.name}</span>
          </button>
        ))}
      </section>

      <section className="chat-card">
        <div className="chat-head">
          <button className="profile-link" onClick={() => onOpenProfile(threadUser.id)}>
            <Avatar user={threadUser} size="md" />
            <div>
              <strong>{threadUser.name}</strong>
              <span>{threadUser.handle}</span>
            </div>
          </button>
        </div>

        <div className="thread-list">
          {(dms[activeThreadId] || []).map((message, index) => (
            <div key={index} className={`message-bubble ${message.me ? "me" : "them"}`}>
              <strong>{message.me ? "You" : message.from}</strong>
              <span>{message.text}</span>
            </div>
          ))}
        </div>

        <textarea
          placeholder="Write a message..."
          value={messageDraft}
          onChange={(e) => onDraftChange(e.target.value)}
        />
        <button className="primary full-width" onClick={onSend}>Send</button>
      </section>
    </div>
  );
}

function ProfileScreen({
  users,
  viewedProfile,
  posts,
  comments,
  onEditOwnProfile,
  onOpenProfile,
  onLike,
  onComment,
  commentDrafts,
  onCommentDraftChange,
  onMessage,
  selectedUserPosts,
  isOwnProfile,
}) {
  return (
    <div className="screen stack-gap">
      <section className="profile-card">
        <div className="profile-top">
          <Avatar user={viewedProfile} size="xl" />
          <div className="profile-meta">
            <span className="eyebrow">Profile</span>
            <h2>{viewedProfile.name}</h2>
            <p>{viewedProfile.handle} · {viewedProfile.city}</p>
            <p>{viewedProfile.bio}</p>
          </div>
        </div>

        <div className="stats-row">
          <Stat label="Posts" value={selectedUserPosts.length} />
          <Stat label="Followers" value={viewedProfile.followers} />
          <Stat label="Following" value={viewedProfile.following} />
        </div>

        <div className="profile-actions">
          {isOwnProfile ? (
            <button className="primary" onClick={onEditOwnProfile}>Edit profile</button>
          ) : (
            <button className="primary" onClick={() => onMessage(viewedProfile.id)}>Message</button>
          )}
        </div>
      </section>

      <section className="section-block">
        <SectionHeader title="Recent posts" subtitle="Profile timeline" />
        <div className="post-list">
          {selectedUserPosts.length > 0 ? (
            selectedUserPosts.map((post) => (
              <PostCard
                key={post.id}
                author={viewedProfile}
                post={post}
                comments={comments[post.id] || []}
                commentDraft={commentDrafts[post.id] || ""}
                onCommentDraftChange={(text) => onCommentDraftChange(post.id, text)}
                onLike={() => onLike(post.id)}
                onComment={() => onComment(post.id)}
                onOpenProfile={() => onOpenProfile(viewedProfile.id)}
                onMessage={() => onMessage(viewedProfile.id)}
                compact
              />
            ))
          ) : (
            <div className="empty-state">No posts yet.</div>
          )}
        </div>
      </section>
    </div>
  );
}

function PostCard({
  author,
  post,
  comments,
  commentDraft,
  onCommentDraftChange,
  onLike,
  onComment,
  onOpenProfile,
  onMessage,
  compact = false,
}) {
  return (
    <article className="post-card">
      <div className="post-top">
        <button className="profile-link" onClick={onOpenProfile}>
          <Avatar user={author} size="md" />
          <div>
            <strong>{author?.name || "Unknown"}</strong>
            <span>{author?.handle || "@unknown"} · {post.createdAt}</span>
          </div>
        </button>
        <button className="ghost-button" onClick={onMessage}>DM</button>
      </div>

      <p className={`post-text ${compact ? "compact" : ""}`}>{post.text}</p>

      {post.media?.length > 0 && (
        <div className="media-grid">
          {post.media.map((item, index) =>
            item.type === "video" ? (
              <video key={index} src={item.src} controls />
            ) : (
              <img key={index} src={item.src} alt="Post media" />
            )
          )}
        </div>
      )}

      <div className="post-actions">
        <button className="action-chip" onClick={onLike}>♥ {post.likes}</button>
        <button className="action-chip" onClick={onComment}>💬 {comments.length}</button>
      </div>

      <div className="comment-box">
        <textarea
          placeholder="Write a comment..."
          value={commentDraft}
          onChange={(e) => onCommentDraftChange(e.target.value)}
        />
        <button className="secondary small-button" onClick={onComment}>Reply</button>
      </div>

      {comments.length > 0 && (
        <div className="comment-list">
          {comments.slice(-2).map((comment) => (
            <div key={comment.id} className="comment-item">
              <strong>{comment.user}</strong>
              <span>{comment.text}</span>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function Avatar({ user, size }) {
  const className = `avatar ${size}`;
  if (!user) return <div className={className}>?</div>;

  return (
    <div className={className} data-accent={user.accent || "sun"}>
      {user.avatarPreview ? <img src={user.avatarPreview} alt={user.name} /> : user.avatarText}
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="section-header">
      <div>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function BottomNav({ tab, onChange }) {
  return (
    <nav className="bottom-nav">
      <button className={tab === TABS.feed ? "active" : ""} onClick={() => onChange(TABS.feed)}>Feed</button>
      <button className={tab === TABS.explore ? "active" : ""} onClick={() => onChange(TABS.explore)}>Explore</button>
      <button className={tab === TABS.messages ? "active" : ""} onClick={() => onChange(TABS.messages)}>DMs</button>
      <button className={tab === TABS.profile ? "active" : ""} onClick={() => onChange(TABS.profile)}>Profile</button>
    </nav>
  );
}

function Modal({ title, subtitle, onClose, children }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>{title}</h3>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close modal">×</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
