"use client";

import { useT } from "@/components/store-language";

import { Facebook, Linkedin, Mail, MessageCircle, Send } from "lucide-react";

const socialLinks = [
  { label: "WhatsApp", href: "https://wa.me/", icon: MessageCircle, platform: "whatsapp", mobileOnly: true },
  { label: "Email", href: "mailto:", icon: Mail, platform: "email", mobileOnly: true },
  { label: "Telegram", href: "https://t.me/share/url", icon: Send, platform: "telegram", mobileOnly: false },
  { label: "LinkedIn", href: "https://www.linkedin.com/sharing/share-offsite/", icon: Linkedin, platform: "linkedin", mobileOnly: false },
  { label: "Facebook", href: "https://www.facebook.com/sharer/sharer.php", icon: Facebook, platform: "facebook", mobileOnly: false },
] as const;

const shareTexts = [
  "J'ai trouvé un superbe site de livres illustrés bilingues chinois-français, je vous le partage.",
  "Je viens de découvrir un joli site d'albums bilingues chinois-français, partageons-le avec tout le monde.",
  "Belle découverte du jour : un site de livres bilingues chinois-français à partager autour de soi.",
];

type SharePlatform = (typeof socialLinks)[number]["platform"];

export function SiteShareStrip() {
  const t = useT();
  const handleShare = (platform: SharePlatform, href: string) => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      window.sessionStorage.setItem(
        "visdar-last-share-action",
        JSON.stringify({
          platform,
          at: Date.now(),
          optimisticUnlock: true,
        }),
      );
      window.dispatchEvent(
        new CustomEvent("visdar:site-shared", {
          detail: {
            platform,
            at: Date.now(),
            optimisticUnlock: true,
          },
        }),
      );
    } catch {
      // Ignore storage/event issues and still open the share target.
    }

    const randomText = t(shareTexts[Math.floor(Math.random() * shareTexts.length)], "Discover Chinese–French picture books and learning tools from Visd AR.");
    const shareUrl = window.location.origin;
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedText = encodeURIComponent(randomText);

    const sharePayload =
      platform === "facebook"
        ? `${href}?u=${encodedUrl}&quote=${encodedText}`
        : platform === "linkedin"
          ? `${href}?url=${encodedUrl}`
          : platform === "telegram"
            ? `${href}?url=${encodedUrl}&text=${encodedText}`
            : platform === "whatsapp"
              ? `${href}?text=${encodeURIComponent(`${randomText} ${shareUrl}`)}`
              : `mailto:?subject=${encodeURIComponent(t("Découverte Visd AR", "Discover Visd AR"))}&body=${encodeURIComponent(`${randomText}\n\n${shareUrl}`)}`;

    if (platform === "email") {
      window.location.href = sharePayload;
      return;
    }

    window.open(sharePayload, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="share-strip">
      <span className="share-strip-label">{t("Partagez cette découverte", "Share this discovery")}</span>
      <div className="share-strip-actions share-strip-actions-second-line">
        {socialLinks.map(({ label, href, icon: Icon, platform, mobileOnly }) => (
          <button
            key={label}
            className={`share-icon-button ${mobileOnly ? "share-mobile-only" : ""}`.trim()}
            type="button"
            aria-label={`Partager sur ${label}`}
            title={`Partager sur ${label}`}
            onClick={() => void handleShare(platform, href)}
          >
            <Icon size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}
