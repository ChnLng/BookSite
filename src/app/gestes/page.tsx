import type { Metadata } from "next";
import deckTotals from "../../../public/gestes/jeu/deck-totals.json";
import styles from "./gestes.module.css";

export const metadata: Metadata = {
  title: "Jeux de lanternes et de gestes",
  description: "Deux lanternes pour jouer avec les gestes, les sinogrammes, les mots et les expressions.",
  alternates: { canonical: "/gestes" },
};

const numbers = new Intl.NumberFormat("fr-FR");
const games = [
  { title: ["Lanterne aux", "sinogrammes"], symbol: "你", deck: `${numbers.format(deckTotals.hanzi)} sinogrammes`, kind: "red", path: "/gestes/jeu/hanzi.html" },
  { title: ["Lanterne du", "vocabulaire"], symbol: "你好", deck: `${numbers.format(deckTotals.vocabulaire)} mots et expressions`, kind: "ink", path: "/gestes/jeu/vocabulaire.html" },
] as const;

export default function GestesPage() {
  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.heading}>
          <h1>Jouer avec les gestes</h1>
        </header>
        <div className={styles.games}>
          {games.map((game) => (
            <a key={game.path} href={game.path} className={styles[game.kind]} aria-label={`Jouer · ${game.title.join(" ")}`}>
              <div className={styles.emblem} aria-hidden="true"><span lang="zh-CN">{game.symbol}</span></div>
              <div className={styles.detail}>
                <h2>{game.title[0]} <span>{game.title[1]}</span></h2>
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
