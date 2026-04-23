"use client";
import { useEffect, useState } from "react";
import api from "../services/api";
import UserCard from "../components/UserCard";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .get("/users")
      .then((res) => setUsers(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0f0f13",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 36,
              height: 36,
              border: "3px solid #6366f1",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 12px",
            }}
          />
          <p
            style={{
              color: "#818cf8",
              fontSize: 12,
              letterSpacing: "0.15em",
              fontFamily: "monospace",
            }}
          >
            LOADING USERS...
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );

  if (error)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0f0f13",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p
          style={{
            color: "#f87171",
            fontFamily: "monospace",
            fontSize: 13,
            border: "1px solid #7f1d1d",
            padding: "12px 24px",
            borderRadius: 10,
            background: "#1f0808",
          }}
        >
          ⚠ {error}
        </p>
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f13",
        padding: "48px 24px",
      }}
    >
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .user-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 14px 20px;
          margin-bottom: 10px;
          animation: fadeUp 0.35s ease both;
          transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
        }
        .user-row:hover {
          background: rgba(99,102,241,0.1);
          border-color: rgba(99,102,241,0.4);
          box-shadow: 0 4px 24px rgba(99,102,241,0.12);
        }
        .view-btn {
          background: #4f46e5;
          color: white;
          border: none;
          padding: 7px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-family: monospace;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          letter-spacing: 0.03em;
        }
        .view-btn:hover {
          background: #6366f1;
          transform: translateY(-1px);
        }
        .avatar {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: rgba(99,102,241,0.2);
          border: 1px solid rgba(99,102,241,0.35);
          display: flex; align-items: center; justify-content: center;
          color: #a5b4fc;
          font-weight: 700;
          font-size: 15px;
          flex-shrink: 0;
        }
      `}</style>

      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            marginBottom: 36,
            paddingBottom: 24,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <p
            style={{
              color: "#6366f1",
              fontSize: 11,
              letterSpacing: "0.2em",
              fontFamily: "monospace",
              marginBottom: 8,
              textTransform: "uppercase",
            }}
          >
            Directory
          </p>
          <h1
            style={{
              color: "#ffffff",
              fontSize: 36,
              fontWeight: 800,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            All Users
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.25)",
              fontSize: 13,
              fontFamily: "monospace",
              marginTop: 6,
            }}
          >
            {users.length} records found
          </p>
        </div>

        {/* Cards */}
        {users.map((user, i) => (
          <div
            key={user.id}
            className="user-row"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div>
                <p
                  style={{
                    color: "#f1f5f9",
                    fontWeight: 600,
                    fontSize: 14,
                    margin: 0,
                  }}
                >
                  {user.name}
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.35)",
                    fontSize: 12,
                    fontFamily: "monospace",
                    margin: "3px 0 0",
                  }}
                >
                  {user.email}
                </p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  color: "rgba(255,255,255,0.15)",
                  fontFamily: "monospace",
                  fontSize: 11,
                }}
              >
                #{String(user.id).padStart(3, "0")}
              </span>
              <button
                className="view-btn"
                onClick={() => (window.location.href = `/users/${user.id}`)}
              >
                View →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
