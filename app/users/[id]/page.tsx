"use client";
import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import api from "@/app/services/api";
import UserForm from "@/app/components/UserForm";
import styles from "./UserDetail.module.css";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  if (!user)
    return (
      <div className={styles.centerScreen}>
        <div className={styles.spinner} />
        <p className={styles.loadingText}>FETCHING USER...</p>
      </div>
    );

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    router.push("/users");
    try {
      await api.delete(`/users/${id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        {/* Back */}
        <button className={styles.backBtn} onClick={() => router.push("/users")}>
          ← Back to Users
        </button>

        {/* Profile Card */}
        <div className={styles.profileCard}>
          <div className={styles.avatarLarge}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className={styles.userName}>{user.name}</h1>
            <p className={styles.userEmail}>{user.email}</p>
            <span className={styles.idBadge}>#{String(user.id).padStart(3, "0")}</span>
          </div>
        </div>

        {/* Info Grid */}
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <p className={styles.infoLabel}>Full Name</p>
            <p className={styles.infoValue}>{user.name}</p>
          </div>
          <div className={styles.infoItem}>
            <p className={styles.infoLabel}>Email Address</p>
            <p className={styles.infoValue}>{user.email}</p>
          </div>
          <div className={styles.infoItem}>
            <p className={styles.infoLabel}>User ID</p>
            <p className={styles.infoValue}>#{user.id}</p>
          </div>
        </div>

        {/* Update Form */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Edit User</h2>
          <UserForm user={user} setUser={setUser} />
        </div>

        {/* Danger Zone */}
        <div className={styles.dangerZone}>
          <div>
            <p className={styles.dangerTitle}>Delete User</p>
            <p className={styles.dangerDesc}>This action cannot be undone.</p>
          </div>
          <button className={styles.deleteBtn} onClick={handleDelete}>
            Delete User
          </button>
        </div>

      </div>
    </div>
  );
}