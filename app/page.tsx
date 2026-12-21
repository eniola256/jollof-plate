import { Suspense } from "react";
import { createPlate } from "./actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default function Home({ searchParams }: Props) {
  return (
    <main className="mx-auto max-w-md p-6">
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-cranberry">
        Christmas 2026
      </p>
      <h1 className="mt-2 font-display text-5xl font-bold leading-tight tracking-tight">
        <span className="text-pine">Fill a plate</span>{" "}
        <span className="text-cranberry">with Christmas love</span> 🍛
      </h1>
      <p className="mt-3 text-ink/80">
        Get your plate and share the link on WhatsApp. Friends add a spoonful: a
        prayer, a joke or a thank-you. On Christmas morning, you read them all.
      </p>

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
    <form action={createPlate} className="mt-8 flex flex-col gap-3">
      <label htmlFor="name" className="text-sm font-medium text-pine">
        Your name
      </label>
      <input
        id="name"
        name="name"
        placeholder="e.g. Eniola"
        maxLength={40}
        required
        className="field"
      />
      {showError && (
        <p className="text-sm text-cranberry">Please enter your name.</p>
      )}
      <button className="btn">Get my plate</button>
    </form>
  );
}
