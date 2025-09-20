// src/components/Header.js

'use client'; // 클라이언트 컴포넌트로 만듭니다.

import Link from 'next/link'; //Link 컴포넌트는 페이지를 이동할 때 브라우저의 전체 페이지를 새로고침하지 않고, 필요한 부분만 빠르게 교체합니다. 
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.link}> 
          <p>홈</p>
        </Link>
        <Link href="/about" className={styles.link}>
          <p>소개</p>
        </Link>
      </nav>
    </header>
  );
}