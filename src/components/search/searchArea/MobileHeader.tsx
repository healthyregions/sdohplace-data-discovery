import * as React from "react";
import { usePlausible } from "next-plausible";
import { EventType } from "@/lib/event";
import { DiscoveryMobileTitle } from "@/components/DiscoveryTitle";

interface MobileHeaderProps {
  title: string;
  onMenuClick: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ title, onMenuClick }) => {
  const plausible = usePlausible();

  const handleGetStartedClick = () => {
    const target = document.getElementById("sdoh-learn-more");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    plausible(EventType.ClickedGetStarted);
  };

  return (
    <div className="flex flex-col w-full">
      <DiscoveryMobileTitle title={title} onMenuClick={onMenuClick} />
      <p
        className="mt-3 text-sm leading-relaxed"
        style={{ textWrap: "balance" }}
      >
        Get access to spatially indexed and curated resources, that are free and
        specifically designed for conducting health equity research.{" "}
        <button
          type="button"
          onClick={handleGetStartedClick}
          style={{
            background: "transparent",
            border: "none",
            padding: 0,
            font: "inherit",
          }}
          className="no-underline text-frenchviolet cursor-pointer"
        >
          <strong>Get started&rarr;</strong>
        </button>
      </p>
    </div>
  );
};

export default MobileHeader;
