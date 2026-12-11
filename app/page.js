import { Geist, Geist_Mono } from "next/font/google";
import styles from "./page.module.css";
import Image from "next/image";
import Counter from "./Counter";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export default function Home() {
  return (
    <div className={styles.page}>
      <Counter />
      <main className={styles.main}>
      </main>
    </div>
  );
}

