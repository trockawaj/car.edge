"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className={styles.header}>
            <div className={`container ${styles.container}`}>
                <div className={styles.logo}>
                    <Link href="/">
                        <span className={styles.logoText}>CAR EDGE</span>
                    </Link>
                </div>

                {/* Hamburger Button */}
                <button
                    className={styles.hamburger}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <span className={`${styles.bar} ${isMenuOpen ? styles.barOpen : ''}`}></span>
                    <span className={`${styles.bar} ${isMenuOpen ? styles.barOpen : ''}`}></span>
                    <span className={`${styles.bar} ${isMenuOpen ? styles.barOpen : ''}`}></span>
                </button>

                {/* Navigation & Actions - Wrapped for Mobile */}
                <div className={`${styles.navWrapper} ${isMenuOpen ? styles.navOpen : ''}`}>
                    <nav className={styles.nav}>
                        <ul className={styles.navList}>
                            <li className={styles.navItem} onClick={() => setIsMenuOpen(false)}>
                                <Link href="/about">ABOUT</Link>
                            </li>
                            <li className={styles.navItem} onClick={() => setIsMenuOpen(false)}>
                                <Link href="/lineup">LINEUP</Link>
                            </li>
                            <li className={styles.navItem} onClick={() => setIsMenuOpen(false)}>
                                <Link href="/news">NEWS</Link>
                            </li>
                            <li className={styles.navItem} onClick={() => setIsMenuOpen(false)}>
                                <Link href="/store">STORE</Link>
                            </li>
                        </ul>
                    </nav>

                    <div className={styles.actions} onClick={() => setIsMenuOpen(false)}>
                        <Link href="/catalog" className={styles.catalogBtn}>
                            CATALOG REQUEST
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
