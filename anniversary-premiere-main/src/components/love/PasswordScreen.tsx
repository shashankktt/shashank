import { motion } from "framer-motion";
import { useState } from "react";

// Hint: enter your anniversary date in DDMMYYYY or any 8-digit code.
// Default unlocks with "11112025" — change to your real anniversary.
const ANNIVERSARY = "23062025";

export function PasswordScreen({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.replace(/\D/g, "") === ANNIVERSARY) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass relative z-10 w-full max-w-md rounded-2xl p-10 text-center"
      >
        <p className="mb-2 text-xs uppercase tracking-[0.4em] text-primary">Private Library</p>
        <h2 className="font-display text-3xl font-bold">Who's Watching?</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          This account is locked. Enter our anniversary date to continue.
        </p>

        <motion.input
          animate={error ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.5 }}
          type="password"
          inputMode="numeric"
          placeholder="DDMMYYYY"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-6 w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-center text-lg tracking-[0.3em] outline-none focus:border-primary focus:ring-2 focus:ring-primary/40"
        />

        {error && (
          <p className="mt-3 text-sm text-primary">
            Wrong date. Try the one I'll never forget.
          </p>
        )}

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-gradient-red px-6 py-3 font-semibold uppercase tracking-wider transition hover:brightness-110 glow-red"
        >
          Unlock Our Story
        </button>

        <p className="mt-6 text-xs text-muted-foreground">
          Hint: the day you said yes to all of this.
        </p>
      </motion.form>
    </div>
  );
}
