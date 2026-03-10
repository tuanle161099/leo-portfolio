import { useEffect, useState } from "react";
import { MapPin, Sparkles } from "lucide-react";
import avatarImage from "../assets/about/avatar.jpg";

function AboutSection() {
  const roles = ["Blockchain", "Front-end", "Back End"];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [roles.length]);

  return (
    <section
      id="about"
      className="min-h-[calc(100vh-5rem)] px-2 pb-12 pt-12 sm:px-4 lg:pt-16"
    >
      <div className="space-y-8">
        <div className="space-y-5">
          <p className="fade-up-delay-1 fade-up max-w-xl text-sm font-medium uppercase tracking-[0.22em] text-black/45">
            About
          </p>

          <div className="grid gap-6 lg:grid-cols-[minmax(320px,420px)_1fr] lg:items-center">
            <div className="fade-up-delay-2 fade-up relative w-full max-w-md lg:max-w-none">
              <div className="absolute inset-0 scale-[1.02] rounded-4xl bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.08),transparent_65%)] blur-xl" />
              <img
                src={avatarImage}
                alt="Le Thanh Tuan"
                className="relative block h-auto w-full rounded-4xl border border-black/8 object-cover shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
              />
            </div>

            <div className="fade-up-delay-3 fade-up space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-black px-4 py-2 text-white shadow-[0_14px_40px_rgba(0,0,0,0.12)]">
                  <Sparkles size={16} strokeWidth={2} />
                  <span className="text-sm font-semibold uppercase tracking-[0.24em]">
                    LE THANH TUAN
                  </span>
                </div>
                <span className="text-black/25">||</span>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-2 text-sm text-black/62 shadow-[0_8px_24px_rgba(0,0,0,0.04)]">
                  <MapPin size={16} strokeWidth={2} className="text-black/72" />
                  <span className="font-mono">Ho Chi Minh City, Vietnam</span>
                </div>
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-none tracking-[-0.05em] text-black sm:text-6xl lg:text-7xl">
                Senior{" "}
                <span
                  key={roles[roleIndex]}
                  className="role-cycle inline-block min-w-[1ch] animate-role-swap"
                >
                  {roles[roleIndex]}
                </span>{" "}
                Developer
              </h1>

              <p className="max-w-3xl text-lg leading-8 text-black/68 sm:text-xl">
                Highly skilled Senior Blockchain Developer with over 3 years of
                experience in Smart Contract development and 4 years in
                Fullstack development, building secure, scalable products across
                DeFi, Web3 wallets, and GamingFi ecosystems.
              </p>
              <p className="max-w-3xl text-lg leading-8 text-black/68 sm:text-xl">
                Deep expertise in Advanced Cryptography including ZKP, MPC,
                Homomorphic Encryption, and Account Abstraction, backed by
                multiple prestigious hackathon wins in the Viction and Solana
                ecosystems.
              </p>
            </div>
          </div>
        </div>

        <div className="fade-up-delay-4 fade-up grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-4xl border border-black/8 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/40">
                Smart Contract
              </p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-black">
                3+ yrs
              </p>
              <p className="mt-2 text-sm leading-6 text-black/60">
                Solidity, Rust, secure protocol architecture, and smart contract
                delivery.
              </p>
            </div>

            <div className="rounded-4xl border border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(246,246,246,0.9))] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/40">
                Fullstack
              </p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-black">
                4 yrs
              </p>
              <p className="mt-2 text-sm leading-6 text-black/60">
                React, Next.js, Node.js, Golang, scalable app architecture, and
                product execution.
              </p>
            </div>
          </article>

          <article className="rounded-4xl border border-black/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(248,248,248,0.92))] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/40">
              Recognition
            </p>
            <p className="mt-4 text-base leading-7 text-black/70">
              Winner of multiple prestigious hackathons in the Viction and
              Solana ecosystems, demonstrating strong execution under real
              product and protocol constraints.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
