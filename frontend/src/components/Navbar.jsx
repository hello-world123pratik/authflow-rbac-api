import { getUserFromToken, logout } from "../auth/auth";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const user = getUserFromToken();

  return (
    <nav className={styles.nav}>
      <h3 className={styles.brand}>
        AuthFlow <span className={styles.break}>RBAC</span> <span className={styles.break}>API</span>
      </h3>

      {user && (
        <div className={styles.userSection}>
          <span className={styles.userName}>{user.name}</span>
          <span className={styles.role}>{user.role.toUpperCase()}</span>
          <button className={styles.logoutBtn} onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
