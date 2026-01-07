"use client"
import "../styles/navbar.css"
import { useRouter } from "next/navigation"

export default function Navbar({
  userRole = "Head Engineer",
  userName = "Dr. Sarah Smith",
}) {
  const router = useRouter()

  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo-box">✚</div>
        <div className="brand-info">
          <h1>MediFix</h1>
          <p>Central Hospital</p>
        </div>
      </div>

      <div className="nav-center">
        <div className="search-wrapper">
          <span style={{ position: "absolute", left: "15px" }}>🔍</span>
          <input
            type="text"
            placeholder="Search equipment ID, ticket #, or user..."
          />
          <span
            style={{ position: "absolute", right: "15px", color: "#cbd5e1" }}
          >
            /
          </span>
        </div>
      </div>

      <div className="nav-right">
        <div className="icon-actions">
          <span>❓</span>
          <span style={{ position: "relative" }}>
            🔔
            <span
              style={{
                position: "absolute",
                top: "-2px",
                right: "-2px",
                background: "#ff4d4f",
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                border: "2px solid white",
              }}
            ></span>
          </span>
        </div>

        <div className="user-profile">
          <img
            src="https://i.pravatar.cc/150?u=sarah"
            alt="profile"
            className="avatar"
          />
          <div className="user-info">
            <span className="name">{userName}</span>
            <span className="role">{userRole}</span>
          </div>
        </div>

        <button className="logout-btn" onClick={() => router.push("/login")}>
          <span>↪</span> Logout
        </button>
      </div>
    </nav>
  )
}
