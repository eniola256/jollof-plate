import { Suspense } from "react";
import { createPlate } from "./actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default function Home({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-3xl font-bold">Jollof Plate 🍛</h1>
      <p className="mt-2">Get your plate. Share the link. Let friends fill it.</p>

      <Suspense fallback={<FormShell />}>
        <FormWithError searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function FormWithError({ searchParams }: Props) {
  const { error } = await searchParams;
  return <FormShell showError={!!error} />;
}

function FormShell({ showError = false }: { showError?: boolean }) {
  return (
    <form action={createPlate} className="mt-6 flex flex-col gap-3">
      <input
        name="name"
        placeholder="Your name"
        maxLength={40}
        required
        className="rounded border p-3"
      />
      {showError && <p className="text-sm text-red-600">Please enter your name.</p>}
      <button className="rounded bg-orange-600 p-3 font-semibold text-white">
        Get my plate
      </button>
    </form>
  );
}