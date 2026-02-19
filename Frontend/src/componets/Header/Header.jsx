import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.header}>
      <div className={styles.logo}>
        <Link to="/">QAPlatform</Link>
      </div>

      <div className={styles.nav}>
        <Link to="#">Signup</Link>
        <Link to="#">Login</Link>
      </div>
    </div>
  );
}

export default Header;
