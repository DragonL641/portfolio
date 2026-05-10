"use client";

import { motion } from "motion/react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";

interface CardWithLogoProps {
  logoIcon?: string;
  logoImage?: string;
  logoReactNode?: ReactNode;
  title: string;
  subtitle?: string;
  period: string;
  descriptions: string[];
  badge?: { icon: string; text: string };
  badgeNode?: ReactNode;
  link?: { url: string; label: string };
  animationDelay?: number;
  animationDirection?: "left" | "right";
}

export default function CardWithLogo({
  logoIcon,
  logoImage,
  logoReactNode,
  title,
  subtitle,
  period,
  descriptions,
  badge,
  badgeNode,
  link,
  animationDelay = 0,
  animationDirection = "left",
}: CardWithLogoProps) {
  const offsetX = animationDirection === "left" ? -30 : 30;
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className="flex w-full flex-col items-center justify-center gap-4 md:flex-row"
      initial={{ opacity: 0, x: offsetX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: animationDelay }}
    >
      {/* Circular logo */}
      <div
        className="shadow-[var(--shadow-card)] h-auto w-[140px] flex-shrink-0 overflow-hidden rounded-full border border-border p-2.5 md:w-[200px]"
      >
        <div className="flex h-[120px] w-full items-center justify-center rounded-full bg-primary/5 md:h-[180px]">
          {logoImage && !imgError ? (
            <Image
              src={logoImage}
              alt={title}
              width={120}
              height={120}
              className="object-contain"
              unoptimized
              onError={() => setImgError(true)}
            />
          ) : logoReactNode ? (
            logoReactNode
          ) : logoIcon ? (
            <Icon icon={logoIcon} width={48} className="text-primary" />
          ) : null}
        </div>
      </div>

      {/* Card body */}
      <div
        className="shadow-[var(--shadow-card)] w-full max-w-full rounded-xl border border-border transition-shadow duration-300 hover:shadow-[var(--shadow-deep)] md:w-auto md:flex-1"
      >
        {/* Header bar */}
        <div
          className="flex items-start justify-between gap-3 rounded-t-xl bg-primary/5 px-4 py-3"
        >
          <div className="min-w-0 flex-1">
            <p className="heading-display font-heading text-[22px] font-bold tracking-[-0.25px]">{title}</p>
            {subtitle && (
              <p className="mt-1.5 font-heading text-base font-medium text-primary">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex-shrink-0">
            <p className="font-heading text-sm text-text-light">
              {period}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-3">
          {descriptions.map((desc, i) => (
            <p key={i} className="text-base leading-relaxed text-text-light">
              {desc}
            </p>
          ))}
          {(badge || badgeNode) && (
            <p className="mt-2 flex items-center gap-1 text-sm font-medium text-primary">
              {badgeNode ?? <Icon icon={badge!.icon} width={14} />}
              {badge?.text}
            </p>
          )}
          {link && (
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block rounded-md bg-primary/10 px-2.5 py-2 text-sm font-heading text-primary transition-colors hover:bg-primary/20"
            >
              {link.label}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
