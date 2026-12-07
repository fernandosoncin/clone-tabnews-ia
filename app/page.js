import { Suspense } from "react";
import Celebration from "./celebration";

const numberFormat = new Intl.NumberFormat("pt-BR");

async function getPublishedTotal() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );
    const total = response.headers.get("X-Pagination-Total-Rows");

    if (response.ok && total !== null && /^\d+$/.test(total)) {
      return numberFormat.format(BigInt(total));
    }
  } catch {
    // A página continua disponível se a API estiver fora do ar.
  }

  return null;
}

async function PublishedTotal() {
  const total = await getPublishedTotal();

  return (
    <p className="total">
      {total === null ? (
        "Total de conteúdos temporariamente indisponível."
      ) : (
        <>
          <strong>{total}</strong> conteúdos publicados no TabNews
        </>
      )}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <Suspense
        fallback={<p className="total">Carregando total de conteúdos…</p>}
      >
        <PublishedTotal />
      </Suspense>
      <a href="https://www.tabnews.com.br/">Visitar o TabNews oficial</a>
      <Celebration />
    </main>
  );
}
