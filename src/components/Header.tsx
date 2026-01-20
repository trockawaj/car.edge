import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.container}`}>
                <div className={styles.logo}>
                    <Link href="/">
                        <span className={styles.logoText}>CAR EDGE</span>
                    </Link>
                </div>

                <nav className={styles.nav}>
                    <ul className={styles.navList}>
                        <li className={styles.navItem}>
                            <Link href="/about">ABOUT</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/lineup">LINEUP</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/news">NEWS</Link>
                        </li>
                        <li className={styles.navItem}>
                            <Link href="/store">STORE</Link>
                        </li>
                    </ul>
                </nav>

                <div className={styles.actions}>
                    <Link href="/catalog" className={styles.catalogBtn}>
                        CATALOG REQUEST
                    </Link>
                </div>
            </div>
        </header>
    );
}
