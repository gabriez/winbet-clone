interface PaymentLogoProps {
  methodId: string;
}

export function PaymentLogo({ methodId }: PaymentLogoProps) {
  switch (methodId) {
    case "bank-transfer":
      return (
        <span className="mt-1 flex h-11 min-w-0 items-center">
          <svg
            viewBox="0 0 24 24"
            className="size-8 text-white/90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="3" x2="21" y1="22" y2="22" />
            <line x1="6" x2="6" y1="18" y2="11" />
            <line x1="10" x2="10" y1="18" y2="11" />
            <line x1="14" x2="14" y1="18" y2="11" />
            <line x1="18" x2="18" y1="18" y2="11" />
            <polygon points="12 2 20 7 4 7" />
          </svg>
        </span>
      );

    case "pago-movil":
      return (
        <span className="mt-1 flex h-11 items-center">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-[#1475E1]/20 text-primary-background">
            <svg
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
              <path d="M12 18h.01" />
            </svg>
          </span>
        </span>
      );

    case "cards":
      return (
        <span className="inline-flex h-10 max-w-full items-center gap-1.5 overflow-hidden rounded-[10px] bg-white px-2">
          <svg
            viewBox="0 0 24 16.2"
            className="h-5 w-auto shrink-0"
            fill="#1A1F71"
            aria-hidden="true"
          >
            <path d="M9.112 4.336 5.97 11.832H3.92L2.374 5.849c-.094-.368-.175-.503-.461-.658C1.447 4.938.677 4.701 0 4.553l.046-.217h3.3a.904.904 0 0 1 .894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 0 1 1.913.336l.34-1.59a5.207 5.207 0 0 0-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 0 0-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656 1.02-2.815.588 2.815zm-8.16-4.84-1.603 7.496H8.34l1.605-7.496z" />
          </svg>
          <svg
            viewBox="0 0 1000 618"
            className="h-5 w-auto shrink-0"
            aria-hidden="true"
          >
            <path fill="#EB001B" d="m308,0a309,309 0 1,0 2,0z" />
            <path fill="#F79E1B" d="m690,0a309,309 0 1,0 2,0z" />
            <path
              fill="#FF5F00"
              d="m500,66a309,309 0 0,0 0,486 309,309 0 0,0 0-486"
            />
          </svg>
        </span>
      );

    case "skrill":
      return (
        <span className="inline-flex h-10 max-w-full items-center overflow-hidden rounded-[10px] bg-white px-2.5">
          <span className="text-sm font-black tracking-tight text-[#141414]">
            Skrill
          </span>
        </span>
      );

    case "tether":
      return (
        <span className="mt-1 inline-flex size-11 items-center justify-center">
          <svg
            fill="none"
            viewBox="0 0 96 96"
            className="size-11"
            aria-hidden="true"
          >
            <path
              fill="#26A17B"
              d="M96 48c0 26.51-21.49 48-48 48S0 74.51 0 48 21.49 0 48 0s48 21.49 48 48"
            />
            <path
              fill="#fff"
              d="M53.766 52.149v-.006c-.33.024-2.031.126-5.826.126-3.03 0-5.163-.09-5.913-.126v.009c-11.664-.513-20.37-2.544-20.37-4.974 0-2.427 8.706-4.458 20.37-4.98v7.932c.762.054 2.946.183 5.964.183 3.62 0 5.436-.15 5.775-.18v-7.929c11.64.519 20.325 2.55 20.325 4.974 0 2.43-8.685 4.455-20.325 4.971m0-10.77v-7.098h16.242V23.457H25.785v10.824h16.242v7.095c-13.2.606-23.127 3.222-23.127 6.354s9.927 5.745 23.127 6.354V76.83h11.739V54.078c13.179-.606 23.082-3.219 23.082-6.348s-9.903-5.742-23.082-6.351"
            />
          </svg>
        </span>
      );

    case "bitcoin":
      return (
        <span className="mt-1 inline-flex size-11 items-center justify-center">
          <svg
            fill="none"
            viewBox="0 0 96 96"
            className="size-11"
            aria-hidden="true"
          >
            <path
              fill="#F7931A"
              d="M95.895 48.105C95.895 74.557 74.452 96 48 96S.105 74.557.105 48.105 21.548.21 48 .21s47.895 21.443 47.895 47.895"
            />
            <path
              fill="#fff"
              d="M69.525 42.18c.93-6.27-3.84-9.645-10.38-11.895l2.115-8.505-5.16-1.29-2.1 8.28c-1.365-.345-2.76-.66-4.14-.975l2.1-8.295-5.175-1.29-2.115 8.49c-1.125-.255-2.235-.51-3.3-.78l-7.14-1.785-1.365 5.52s3.84.885 3.75.93a2.763 2.763 0 0 1 2.414 3.011l.001-.01-2.415 9.69c.213.049.394.106.568.174l-.028-.01-.54-.135-3.39 13.5a1.88 1.88 0 0 1-2.383 1.226l.013.004-3.765-.93L24.525 63l6.735 1.665 3.69.96-2.145 8.595 5.175 1.29 2.115-8.505c1.41.375 2.775.735 4.125 1.065l-2.115 8.475 5.175 1.29 2.13-8.58c8.835 1.665 15.465.99 18.255-6.99 2.25-6.42-.105-10.125-4.755-12.54 3.39-.72 5.925-2.955 6.615-7.545M57.69 58.755c-1.59 6.435-12.405 3-15.915 2.085L44.61 49.5c3.51.825 14.76 2.565 13.08 9.255m1.605-16.665c-1.5 5.85-10.5 2.865-13.38 2.145l2.58-10.32c2.91.72 12.315 2.085 10.8 8.175"
            />
          </svg>
        </span>
      );

    case "ethereum":
      return (
        <span className="mt-1 inline-flex size-11 items-center justify-center">
          <svg
            fill="none"
            viewBox="0 0 96 96"
            className="size-11"
            aria-hidden="true"
          >
            <path
              fill="#627EEA"
              d="M96 48c0 26.51-21.49 48-48 48S0 74.51 0 48 21.49 0 48 0s48 21.49 48 48"
            />
            <path fill="#fff" d="M49.5 12v26.61L72 48.66z" opacity=".6" />
            <path fill="#fff" d="M49.5 12 27 48.66l22.5-10.05z" />
            <path fill="#fff" d="M49.5 65.91V84L72 52.845z" opacity=".6" />
            <path fill="#fff" d="M49.5 84V65.895L27 52.845z" />
            <path
              fill="#fff"
              d="M49.5 61.725 72 48.66 49.5 38.61z"
              opacity=".2"
            />
            <path fill="#fff" d="m27 48.66 22.5 13.065V38.61z" opacity=".6" />
          </svg>
        </span>
      );

    case "usdc":
      return (
        <span className="mt-1 inline-flex size-11 items-center justify-center">
          <svg
            fill="none"
            viewBox="0 0 96 96"
            className="size-11"
            aria-hidden="true"
          >
            <circle cx="48" cy="48" r="48" fill="#2775CA" />
            <path
              fill="#fff"
              d="M48 16a32 32 0 1 0 0 64 32 32 0 0 0 0-64Zm0 58a26 26 0 1 1 0-52 26 26 0 0 1 0 52Z"
              opacity=".3"
            />
            <text
              x="48"
              y="58"
              textAnchor="middle"
              fill="#fff"
              fontSize="34"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              $
            </text>
          </svg>
        </span>
      );

    case "solana":
      return (
        <span className="mt-1 inline-flex size-11 items-center justify-center">
          <svg
            fill="none"
            viewBox="0 0 96 96"
            className="size-11"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="sol-grad"
                x1="12"
                y1="84"
                x2="84"
                y2="12"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#9945FF" />
                <stop offset="1" stopColor="#14F195" />
              </linearGradient>
            </defs>
            <circle cx="48" cy="48" r="48" fill="#10141F" />
            <path
              fill="url(#sol-grad)"
              d="M28 60.5h36.5l5.5 6.5H22.5l5.5-6.5Zm0-16h42l-5.5 6.5H22.5l5.5-6.5Zm5.5-16H70l-5.5 6.5H28l5.5-6.5Z"
            />
          </svg>
        </span>
      );

    default:
      return null;
  }
}
