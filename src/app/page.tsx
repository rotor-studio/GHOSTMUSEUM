import Link from "next/link";

export default function LandingPage() {
  const repoUrl = "https://github.com/rotor-studio/GHOSTMUSEUM";
  return (
    <main className="landing-page">
      <Link href="/museum" className="landing-title" aria-label="Entrar en el museo">
        GHOST MUSEUM
      </Link>
      <footer className="landing-footer">
        <Link href="/museum">Enter</Link>
        <Link href="/admin">Admin</Link>
        <a href={repoUrl} target="_blank" rel="noreferrer">
          Repositorio
        </a>
      </footer>
    </main>
  );
}
