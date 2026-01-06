"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Wallet } from "@coinbase/onchainkit/wallet";
import { useAccount } from "wagmi";
import { useMiniKit } from "@coinbase/onchainkit/minikit";
// import { useQuickAuth } from "@coinbase/onchainkit/minikit";
import styles from "./page.module.css";

export default function Home() {
  // If you need to verify the user's identity, you can use the useQuickAuth hook.
  // This hook will verify the user's signature and return the user's FID. You can update
  // this to meet your needs. See the /app/api/auth/route.ts file for more details.
  // Note: If you don't need to verify the user's identity, you can get their FID and other user data
  // via `useMiniKit().context?.user`.
  // const { data, isLoading, error } = useQuickAuth<{
  //   userFid: string;
  // }>("/api/auth");

  const { setMiniAppReady, isMiniAppReady } = useMiniKit();
  const { isConnected } = useAccount();
  const [lastCheckIn, setLastCheckIn] = useState<string | null>(null);

  useEffect(() => {
    if (!isMiniAppReady) {
      setMiniAppReady();
    }
  }, [setMiniAppReady, isMiniAppReady]);

  const handleCheckIn = () => {
    if (!isConnected) {
      alert("Please connect your wallet first.");
      return;
    }

    const today = new Date().toLocaleDateString();
    if (lastCheckIn === today) {
      alert("You have already checked in today!");
      return;
    }

    setLastCheckIn(today);
  };

  return (
    <div className={styles.container}>
      <header className={styles.headerWrapper}>
        <Wallet />
      </header>

      <div className={styles.content}>
        <h1 className={styles.title}>Daily Check-In</h1>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginTop: '20px' }}>
          <button
            onClick={handleCheckIn}
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              borderRadius: '8px',
              backgroundColor: '#0052FF',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Check In Today
          </button>

          {lastCheckIn && (
            <p>Last checked in: {lastCheckIn}</p>
          )}
        </div>
      </div>
    </div>
  );
}
