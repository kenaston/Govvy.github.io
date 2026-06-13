import { Icon } from "./Icon";

/**
 * Path to the tip QR image. To use your own QR, drop the image into the
 * `public/` folder and point this at it (e.g. "/tip-qr.png").
 */
export const TIP_QR_SRC = "/tip-qr.svg";

interface TipJarProps {
  variant?: "card" | "compact";
  className?: string;
}

export function TipJar({ variant = "card", className = "" }: TipJarProps) {
  if (variant === "compact") {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <img
          src={TIP_QR_SRC}
          alt="QR code to leave a tip for Govvy"
          width={88}
          height={88}
          className="h-22 w-22 shrink-0 rounded-xl border border-sand-200 bg-white p-1.5"
          loading="lazy"
        />
        <div>
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-ocean-900">
            <Icon name="heart" size={15} className="text-sun-500" />
            Tip the maker
          </h3>
          <p className="mt-1 max-w-[15rem] text-xs leading-relaxed text-ocean-800/70">
            Govvy is free and independent. If it helped you, scan to leave a tip
            — thank you!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center gap-6 rounded-2xl border border-sand-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8 ${className}`}
    >
      <img
        src={TIP_QR_SRC}
        alt="QR code to leave a tip for Govvy"
        width={160}
        height={160}
        className="h-40 w-40 shrink-0 rounded-xl border border-sand-200 bg-white p-2"
        loading="lazy"
      />
      <div className="text-center sm:text-left">
        <h3 className="flex items-center justify-center gap-2 sm:justify-start font-display text-lg font-semibold text-ocean-900">
          <Icon name="heart" size={20} className="text-sun-500" />
          Support Govvy
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ocean-800/75">
          Govvy is a free, independent project built and maintained by one
          person. There are no ads and nothing to sell — just a directory meant
          to help Florida taxpayers find what they're owed. If it saved you time
          or money, a small tip keeps it running and ad-free.
        </p>
        <p className="mt-3 text-xs font-medium text-ocean-800/55">
          Scan the QR code with your phone&apos;s camera to leave a tip.
        </p>
      </div>
    </div>
  );
}
