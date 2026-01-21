import React, { useMemo, useState } from "react";
import { Routes, Route, Link, useLocation, useParams } from "react-router-dom";

/* -------------------- SHELL (TOP NAV) -------------------- */

function Shell({ children }) {
  const loc = useLocation();

  const nav = useMemo(
    () => [
      { to: "/", label: "Home" },
      { to: "/categories", label: "Categories" },
      { to: "/feed", label: "Feed" },
      { to: "/events", label: "Events" },
      { to: "/pricing", label: "Pricing" },
      { to: "/ai", label: "AI" },
      { to: "/minisites", label: "MiniSites" },
      { to: "/dashboard", label: "Dashboard" },
      { to: "/creator", label: "Creator" },
      { to: "/admin", label: "Admin" },
      { to: "/architecture", label: "Architecture" },
    ],
    []
  );

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" to="/">
            AggregatorWireframes
          </Link>

          <nav className="nav">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={loc.pathname === n.to ? "navlink active" : "navlink"}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="authButtons">
            <Link className="btn btn-outline" to="/login">
              Login
            </Link>
            <Link className="btn btn-primary" to="/register">
              Register
            </Link>
          </div>
        </div>
      </header>

      <main className="container">{children}</main>

      <footer className="footer">
        <div className="container footer-inner">
          Aggregator Platform (UI/UX Wireframe Prototype in React + CSS)
        </div>
      </footer>
    </div>
  );
}

/* -------------------- SHARED UI -------------------- */

function Card({ title, desc, to }) {
  return (
    <Link to={to || "#"} className="card">
      <div className="card-title">{title}</div>
      <div className="card-desc">{desc}</div>
      <div className="card-meta">Click to open →</div>
    </Link>
  );
}

/* -------------------- PAGES -------------------- */

function Home() {
  return (
    <div className="stack">
      <section className="panel hero">
        <h1>
          One platform for News, Videos, Op-Ed, Livestream Widgets, Meetups, Job Fairs
          and Mini-client websites
        </h1>
        <p>
          Clickable wireframe prototype of an Aggregator Platform that supports paid
          subscriptions + AI assistant + creator dashboards.
        </p>
        <div className="row">
          <Link className="btn btn-primary" to="/feed">
            Explore Feed
          </Link>
          <Link className="btn btn-outline" to="/pricing">
            Subscribe
          </Link>
        </div>
      </section>

      <section className="stack">
        <h2 className="sectionTitle">Core Modules</h2>
        <div className="grid grid-3">
          <Card title="Premium Paywall" desc="Subscription access UI" to="/pricing" />
          <Card title="AI Assistant" desc="Summaries + recommendations" to="/ai" />
          <Card title="Mini-site Builder" desc="Build mini client portals" to="/minisites" />
        </div>
      </section>

      <section className="stack">
        <h2 className="sectionTitle">Trending</h2>
        <div className="grid grid-3">
          <Card title="Tech: AI Funding Trends" desc="Short preview + tags" to="/content/1" />
          <Card title="Business: Market Updates" desc="Premium insights preview" to="/content/2" />
          <Card title="Op-Ed: Digital Economy" desc="Contributor editorial" to="/content/3" />
        </div>
      </section>
    </div>
  );
}

function Categories() {
  const cats = [
    "Tech",
    "Business",
    "Politics",
    "Sports",
    "Entertainment",
    "Education",
    "Health",
    "Jobs",
  ];

  return (
    <div className="stack">
      <section className="panel">
        <div className="row row-space">
          <div>
            <h2>Explore Categories</h2>
            <p className="muted">Filters: Latest | Popular | Most Shared</p>
          </div>
          <input className="input" placeholder="Search content..." />
        </div>
      </section>

      <div className="grid grid-4">
        {cats.map((c) => (
          <div key={c} className="panel">
            <div className="card-title">{c}</div>
            <div className="muted">Aggregated feeds + premium content</div>
            <div className="row" style={{ marginTop: 14 }}>
              <Link className="btn btn-primary" to="/feed">
                Open Feed
              </Link>
              <Link className="btn btn-outline" to="/pricing">
                Subscribe
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Feed() {
  return (
    <div className="stack">
      <section className="panel">
        <div className="row row-space">
          <div>
            <h2>Content Feed</h2>
            <p className="muted">Sort + filter + save + share</p>
          </div>
          <div className="row">
            <select className="input">
              <option>Latest</option>
              <option>Popular</option>
              <option>Most Shared</option>
            </select>
            <select className="input">
              <option>All</option>
              <option>News</option>
              <option>Video</option>
              <option>Op-Ed</option>
            </select>
          </div>
        </div>
      </section>

      <div className="grid grid-2">
        {[1, 2, 3, 4, 5, 6].map((id) => (
          <Link key={id} to={`/content/${id}`} className="panel linkPanel">
            <div className="row row-space">
              <div className="stack">
                <div className="tiny muted">Source: Partner {id}</div>
                <div className="card-title">Headline content title #{id}</div>
                <div className="muted">
                  Short preview summary for the aggregated story, showing what users will
                  see on feed.
                </div>
                <div className="row tags">
                  <span className="tag">#AI</span>
                  <span className="tag">#Business</span>
                  <span className="tag">#Nigeria</span>
                </div>
              </div>

              <div className="thumb">Thumbnail</div>
            </div>

            <div className="row row-space" style={{ marginTop: 12 }}>
              <div className="row">
                <button className="btn btn-outline" type="button">
                  ⭐ Save
                </button>
                <button className="btn btn-outline" type="button">
                  🔁 Share
                </button>
              </div>
              <span className="pill">12 mins ago</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ContentPage() {
  const { id } = useParams();
  return (
    <div className="grid grid-3 split">
      <div className="stack span-2">
        <section className="panel">
          <div className="tiny muted">Source: Partner {id} • Jan 19, 2026</div>
          <h2 style={{ marginTop: 10 }}>Full content detail view for post #{id}</h2>
          <p className="muted">
            This area displays the full article / video player / op-ed content.
          </p>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn btn-outline">⭐ Save</button>
            <button className="btn btn-outline">🔁 Share</button>
            <Link className="btn btn-primary" to="/pricing">
              Unlock Premium
            </Link>
          </div>
        </section>

        <section className="panel">
          <h3>Comments</h3>
          <div className="commentBox muted">Comments section placeholder...</div>
        </section>
      </div>

      <aside className="stack">
        <section className="panel">
          <h3>AI Summary (Premium)</h3>
          <p className="muted">Subscribe to unlock AI summary + recommendations.</p>
          <Link className="btn btn-outline" to="/ai">
            Open AI Assistant
          </Link>
        </section>

        <section className="panel">
          <h3>Related</h3>
          <div className="stack">
            <Link className="simpleLink" to="/content/10">
              Related story A →
            </Link>
            <Link className="simpleLink" to="/content/11">
              Related story B →
            </Link>
            <Link className="simpleLink" to="/content/12">
              Related story C →
            </Link>
          </div>
        </section>
      </aside>
    </div>
  );
}

function Pricing() {
  return (
    <div className="stack">
      <section className="panel">
        <h2>Pricing Plans</h2>
        <p className="muted">
          Subscription unlocks premium content, AI assistant, events, and mini-sites.
        </p>
      </section>

      <div className="grid grid-3">
        <div className="panel">
          <div className="card-title">Free</div>
          <div className="muted">Limited access + Ads</div>
          <div className="price">₦0</div>
          <ul className="list">
            <li>✅ Basic access</li>
            <li>✅ Limited saved items</li>
            <li>❌ AI summary</li>
          </ul>
          <button className="btn btn-outline full">Continue Free</button>
        </div>

        <div className="panel featured">
          <div className="card-title">Pro</div>
          <div className="muted">Best for individuals</div>
          <div className="price">
            ₦3,000 <span className="small">/mo</span>
          </div>
          <ul className="list">
            <li>✅ Premium content</li>
            <li>✅ AI assistant</li>
            <li>✅ Unlimited saves</li>
            <li>✅ Events access</li>
          </ul>
          <Link className="btn btn-primary full" to="/checkout">
            Subscribe Pro
          </Link>
        </div>

        <div className="panel">
          <div className="card-title">Enterprise</div>
          <div className="muted">Organizations & partners</div>
          <div className="price">Custom</div>
          <ul className="list">
            <li>✅ White-label portals</li>
            <li>✅ Multiple admins</li>
            <li>✅ Advanced analytics</li>
          </ul>
          <button className="btn btn-outline full">Contact Sales</button>
        </div>
      </div>
    </div>
  );
}

function Checkout() {
  return (
    <div className="stack center">
      <section className="panel auth">
        <h2>Checkout</h2>
        <p className="muted">Paystack/Flutterwave subscription checkout UI.</p>

        <div className="row row-space">
          <span className="muted">Plan</span>
          <b>Pro Monthly</b>
        </div>
        <div className="row row-space">
          <span className="muted">Total</span>
          <b>₦3,000</b>
        </div>

        <div className="note muted">
          Payment methods: Card / Transfer / USSD (backend integration later)
        </div>

        <button className="btn btn-primary full">Subscribe Now</button>
      </section>
    </div>
  );
}

function Events() {
  const items = ["Tech Meetup", "Job Fair", "Startup Pitch Night", "AI Webinar"];
  return (
    <div className="stack">
      <section className="panel">
        <h2>Events / Meetups / Job Fairs</h2>
        <p className="muted">Event listing + registration UX.</p>
      </section>

      <div className="grid grid-2">
        {items.map((e) => (
          <section className="panel" key={e}>
            <div className="card-title">{e}</div>
            <p className="muted">Date, time, venue/online link, registration info.</p>
            <button className="btn btn-primary">Register</button>
          </section>
        ))}
      </div>
    </div>
  );
}

function AIChat() {
  return (
    <div className="grid grid-3 split">
      <section className="panel span-2">
        <h2>AI Assistant</h2>
        <p className="muted">Personalized summaries + recommendations + smart search.</p>

        <div className="chat">
          <div className="chatBubble user">👤 Summarize today’s top stories.</div>
          <div className="chatBubble bot">
            🤖 Top insights: Tech funding surge, inflation report, job fair updates...
          </div>
        </div>

        <div className="row">
          <input className="input" placeholder="Ask AI..." />
          <button className="btn btn-primary">Send</button>
        </div>
      </section>

      <aside className="panel">
        <h3>Suggested Prompts</h3>
        <div className="stack">
          {[
            "Summarize top news",
            "Show business opportunities",
            "Give tech trends this week",
            "Find job fairs near me",
            "Recommend videos",
          ].map((p) => (
            <button className="btn btn-outline full" key={p}>
              {p}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

function MiniSites() {
  return (
    <div className="grid grid-3 split">
      <section className="panel span-2">
        <h2>Mini-client Website Builder</h2>
        <p className="muted">Partners can create mini-sites: clientname.aggregator.com</p>

        <div className="grid grid-2">
          <div className="panel inner">
            <h3>Builder</h3>
            <label className="label">Template</label>
            <select className="input">
              <option>News Portal</option>
              <option>Corporate Blog</option>
              <option>Video Hub</option>
            </select>

            <label className="label">Site title</label>
            <input className="input" placeholder="TechDaily" />

            <label className="label">Subdomain</label>
            <input className="input" placeholder="techdaily" />

            <button className="btn btn-primary full">Publish Mini-Site</button>
          </div>

          <div className="panel inner">
            <h3>Live Preview</h3>
            <div className="preview">Preview Window</div>
          </div>
        </div>
      </section>

      <aside className="panel">
        <h3>Published Sites</h3>
        <div className="stack">
          {["techdaily", "lagosbiz", "naijaedu"].map((s) => (
            <div className="pillRow" key={s}>
              <span>{s}.aggregator.com</span>
              <span className="status">Live</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="grid grid-3 split">
      <section className="stack span-2">
        <div className="panel">
          <h2>User Dashboard</h2>
          <p className="muted">Subscription status + recommended feed + saved items.</p>
        </div>

        <div className="panel">
          <h3>Subscription</h3>
          <div className="row row-space">
            <span className="muted">Status</span>
            <b className="good">Active (Pro)</b>
          </div>
          <div className="row">
            <button className="btn btn-outline">Upgrade</button>
            <button className="btn btn-outline">Cancel</button>
          </div>
        </div>
      </section>

      <aside className="panel">
        <h3>Quick Actions</h3>
        <div className="stack">
          <Link className="btn btn-outline full" to="/feed">
            Open Feed
          </Link>
          <Link className="btn btn-outline full" to="/ai">
            Ask AI
          </Link>
          <Link className="btn btn-outline full" to="/categories">
            Browse Categories
          </Link>
        </div>
      </aside>
    </div>
  );
}

function Creator() {
  return (
    <div className="stack">
      <section className="panel">
        <h2>Creator Dashboard</h2>
        <p className="muted">Post content, upload videos, publish op-eds and analytics.</p>
      </section>

      <div className="grid grid-3">
        <Card title="Post Article" desc="Rich text editor wireframe" to="#" />
        <Card title="Upload Video" desc="Upload or YouTube embed wireframe" to="#" />
        <Card title="Analytics" desc="Views, subs, comments wireframe" to="#" />
      </div>
    </div>
  );
}

function Admin() {
  return (
    <div className="stack">
      <section className="panel">
        <h2>Admin Dashboard</h2>
        <p className="muted">Users, billing, moderation, partners, reports.</p>
      </section>

      <div className="grid grid-3">
        <Card title="Users" desc="User management module" to="#" />
        <Card title="Billing" desc="Payments + subscriptions" to="#" />
        <Card title="Moderation" desc="AI moderation + reports" to="#" />
      </div>
    </div>
  );
}

function Architecture() {
  return (
    <div className="stack">
      <section className="panel">
        <h2>System Architecture (Wireframe)</h2>
        <p className="muted">
          High-level architecture design: frontend, backend microservices, databases, and AI layer.
        </p>
      </section>

      <div className="grid grid-3">
        <section className="panel">
          <h3>Frontend</h3>
          <ul className="list">
            <li>• Web App (React / Next.js)</li>
            <li>• Mobile App (Flutter / React Native)</li>
            <li>• Admin Dashboard</li>
          </ul>
        </section>

        <section className="panel">
          <h3>Backend (API)</h3>
          <ul className="list">
            <li>• Auth Service</li>
            <li>• Content Aggregation Service</li>
            <li>• Subscription/Billing Service</li>
            <li>• Events/Livestream Service</li>
            <li>• AI Service</li>
          </ul>
        </section>

        <section className="panel">
          <h3>Data Layer</h3>
          <ul className="list">
            <li>• PostgreSQL</li>
            <li>• Redis cache</li>
            <li>• Object Storage (S3)</li>
            <li>• Search (Elastic)</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

/* -------------------- AUTH (UPDATED FOR CLIENTS) -------------------- */

function Auth({ mode }) {
  const [accountType, setAccountType] = useState("user");
  const isRegister = mode === "register";
  const isClient = isRegister && accountType === "client";

  return (
    <div className="stack center">
      <section className="panel auth">
        <h2>{isRegister ? "Register Account" : "Login"}</h2>
        <p className="muted">
          {isRegister
            ? "Register as a User, Creator, Partner, or Client on the aggregator platform."
            : "Login to continue."}
        </p>

        {isRegister && (
          <>
            <label className="label">Account Type</label>
            <select
              className="input fullInput"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
            >
              <option value="user">User (Reader/Subscribers)</option>
              <option value="creator">Creator (Publish Content)</option>
              <option value="partner">Partner (Feed Source)</option>
              <option value="client">Client (Mini-site Owner)</option>
            </select>
          </>
        )}

        {isRegister && (
          <>
            <label className="label">Full name</label>
            <input className="input fullInput" placeholder="Full name" />
          </>
        )}

        <label className="label">Email</label>
        <input className="input fullInput" placeholder="Email" />

        <label className="label">Password</label>
        <input className="input fullInput" type="password" placeholder="Password" />

        {isRegister && (
          <>
            <label className="label">Confirm password</label>
            <input
              className="input fullInput"
              type="password"
              placeholder="Confirm password"
            />
          </>
        )}

        {/* CLIENT REGISTRATION FIELDS */}
        {isClient && (
          <div className="panel inner" style={{ marginTop: 10 }}>
            <div className="card-title">Client Registration Details</div>
            <p className="muted tiny" style={{ marginTop: 6 }}>
              Clients can create a mini-client website on the aggregator platform.
            </p>

            <label className="label">Company / Organization name</label>
            <input className="input fullInput" placeholder="Company name" />

            <label className="label">Phone number</label>
            <input className="input fullInput" placeholder="+234..." />

            <label className="label">Business Industry</label>
            <select className="input fullInput">
              <option>Media</option>
              <option>Education</option>
              <option>Tech</option>
              <option>Finance</option>
              <option>Healthcare</option>
              <option>Others</option>
            </select>

            <label className="label">Company Address</label>
            <input className="input fullInput" placeholder="Address" />

            <label className="label">Website (optional)</label>
            <input className="input fullInput" placeholder="https://..." />

            <label className="label">Mini-site subdomain choice</label>
            <input className="input fullInput" placeholder="e.g. techdaily" />

            <label className="label">Do you want white-label (Enterprise)?</label>
            <select className="input fullInput">
              <option>No</option>
              <option>Yes</option>
            </select>
          </div>
        )}

        <button className="btn btn-primary full" style={{ marginTop: 10 }}>
          {isRegister ? "Create Account" : "Login"}
        </button>

        <div className="tiny muted" style={{ marginTop: 12 }}>
          {isRegister ? (
            <>
              Already have an account?{" "}
              <Link className="simpleLink" to="/login">
                Login →
              </Link>
            </>
          ) : (
            <>
              New here?{" "}
              <Link className="simpleLink" to="/register">
                Create account →
              </Link>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

/* -------------------- APP ROUTES -------------------- */

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/events" element={<Events />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/ai" element={<AIChat />} />
        <Route path="/minisites" element={<MiniSites />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/creator" element={<Creator />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/architecture" element={<Architecture />} />
        <Route path="/content/:id" element={<ContentPage />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
      </Routes>
    </Shell>
  );
}
