"use client";
import { useState } from "react";
import api from "@/app/services/api";
import styles from "./UserForm.module.css";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserForm({ user, setUser }: { user: User; setUser: (u: User) => void }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      const res = await api.put(`/users/${user.id}`, { name, email });
      setUser(res.data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label}>Full Name</label>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
      </div>
      <div className={styles.field}>
        <label className={styles.label}>Email Address</label>
        <input
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />
      </div>
      <button
        className={`${styles.saveBtn} ${success ? styles.success : ""}`}
        onClick={handleUpdate}
        disabled={saving}
      >
        {saving ? "Saving..." : success ? "✓ Saved!" : "Update User"}
      </button>
    </div>
  );
}