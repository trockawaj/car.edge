import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.top}>
                    <div className={styles.logo}>
                        <span className={styles.logoText}>CAR EDGE</span>
                    </div>
                    <div className={styles.links}>
                        <Link href="/about">ABOUT</Link>
                        <Link href="/lineup">LINEUP</Link>
                        <Link href="/news">NEWS</Link>
                        <Link href="/store">STORE</Link>
                        <Link href="/contact">CONTACT</Link>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p className={styles.copyright}>&copy; {new Date().getFullYear()} CAR EDGE. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}
