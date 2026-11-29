import type { Metadata } from "next";
import styles from "./gestes.module.css";

export const metadata: Metadata = {
  title: "Jeux de gestes · HSK 1",
  description: "Deux jeux de lanterne pour lire et prononcer les sinogrammes et le vocabulaire du HSK 3.0 niveau 1.",
  alternates: { canonical: "/gestes" },
};

const games = [
  { name: "Lanterne aux sinogrammes", symbol: "你", deck: "246 sinogrammes", kind: "red", path: "/gestes/jeu/hanzi.html" },
  { name: "Lanterne des mots", symbol: "你好", deck: "300 mots", kind: "ink", path: "/gestes/jeu/vocabulaire.html" },
] as const;

export default function GestesPage() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.heading}>
          <h1>Jouer avec les gestes</h1>
          <p>HSK 3.0 · Niveau 1</p>
        </header>
        <div className={styles.games}>
          {games.map((game) => (
            <a key={game.path} href={game.path} className={styles[game.kind]} aria-label={`Jouer · ${game.name}`}>
              <div className={styles.emblem} aria-hidden="true"><span lang="zh-CN">{game.symbol}</span></div>
              <div className={styles.detail}>
                <h2>{game.name}</h2>
                <p>{game.deck}</p>
                <span className={styles.play}>Jouer</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
