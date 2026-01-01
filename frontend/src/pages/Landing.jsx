import { Link } from "react-router-dom";
import styles from "./Landing.module.css";

export default function Landing() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.hero}>
        <h1>AuthFlow</h1>
        <p className={styles.tagline}>
          Organize your work. Control access. Stay in charge.
        </p>

        <div className={styles.actions}>
          <Link to="/login" className={styles.primaryBtn}>
            Sign In
          </Link>
          <Link to="/register" className={styles.secondaryBtn}>
            Create Account
          </Link>
        </div>
      </header>

      <section className={styles.section}>
        <div className={styles.feature}>
          <h3>Account-based Access</h3>
          <p>
            Each user gets a secure personal workspace. Your data stays private
            and protected.
          </p>
        </div>

        <div className={styles.feature}>
          <h3>Controlled Permissions</h3>
          <p>
            Different users have different levels of access, ensuring actions
            are performed by the right people.
          </p>
        </div>

        <div className={styles.feature}>
          <h3>Task Organization</h3>
          <p>
            Create, track, and manage tasks efficiently with clear ownership
            and status.
          </p>
        </div>

        <div className={styles.feature}>
          <h3>Built for Growth</h3>
          <p>
            Designed to scale smoothly as more users, roles, and features are
            added over time.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Simple. Secure. Reliable.</p>
      </footer>
    </div>
  );
}
