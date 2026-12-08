import * as React from "react";
import Image from "next/image";
import { AiOutlineMenu } from "react-icons/ai";

type HeadingLevel = "h1" | "h2";

const LOGO_SRC = "/icons/discovery_logo.svg";
const LOGO_ALT = "Data Discovery Logo";

type DiscoveryTitleProps = {
  title: string;
  as?: HeadingLevel;
  children?: React.ReactNode;
};

type DiscoveryMobileTitleProps = {
  title: string;
  as?: HeadingLevel;
  onMenuClick?: () => void;
};

export function DiscoveryTitle({
  title,
  as: Heading = "h2",
  children,
}: DiscoveryTitleProps): JSX.Element {
  return (
    <div className={`flex gap-8 ${children ? "items-start" : "items-center"}`}>
      <Image
        src={LOGO_SRC}
        alt={LOGO_ALT}
        width={80}
        height={80}
        className="flex-shrink-0"
        style={{ objectFit: "contain" }}
      />
      <div className="flex flex-col min-w-0">
        <Heading className="m-0 text-[3em]">{title}</Heading>
        {children}
      </div>
    </div>
  );
}

export function DiscoveryMobileTitle({
  title,
  as: Heading = "h2",
  onMenuClick,
}: DiscoveryMobileTitleProps): JSX.Element {
  const handleMenuClick = () => {
    document.getElementById("navbar-mobile-trigger")?.click();
    onMenuClick?.();
  };

  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-3">
        <Image
          src={LOGO_SRC}
          alt={LOGO_ALT}
          width={50}
          height={50}
          style={{ objectFit: "contain" }}
        />
        <Heading className="m-0 text-2xl font-fredoka">{title}</Heading>
      </div>
      <button
        type="button"
        onClick={handleMenuClick}
        className="p-2 bg-transparent border-none cursor-pointer"
        aria-label="Open menu"
      >
        <AiOutlineMenu size={28} />
      </button>
    </div>
  );
}
