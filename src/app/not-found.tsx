import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell narrow">
      <h1>Obra no encontrada</h1>
      <p>La referencia solicitada no existe en la coleccion local actual.</p>
      <Link href="/museum" className="back-link">
        Volver al indice del museo
      </Link>
    </main>
  );
}
