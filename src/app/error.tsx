"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="panel directory">
      <h1 className="text-xl font-bold">No se pudo abrir esta vista</h1>
      <p className="empty" role="alert">Puedes volver a intentarlo.</p>
      <button type="button" className="button" onClick={reset}>Reintentar</button>
    </section>
  );
}
