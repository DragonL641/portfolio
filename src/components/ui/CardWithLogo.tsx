"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Image from "next/image";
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

  return (
    <motion.div
      className="flex w-full flex-col items-center justify-center gap-4 md:flex-row"
      initial={{ opacity: 0, x: offsetX }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: animationDelay }}
    >
      {/* Circular logo */}
      <div
        className="shadow-[5px_5px_5px_var(--color-card-shadow)] h-auto w-[200px] flex-shrink-0 overflow-hidden rounded-full border border-border p-2.5"
      >
        <div className="flex h-[180px] w-full items-center justify-center rounded-full bg-primary/5">
          {logoImage ? (
            <Image
              src={logoImage}
              alt={title}
              width={120}
              height={120}
              className="object-contain"
              unoptimized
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
        className="shadow-[5px_5px_5px_var(--color-card-shadow)] w-full max-w-full rounded-[7px] border-b border-l border-r border-border md:w-auto md:flex-1"
      >
        {/* Header bar */}
        <div
          className="bg-primary/47 flex items-start justify-between rounded-t-[7px] px-2.5 py-2.5"
        >
          <div className="w-[80%]">
            <p className="font-heading text-[23px] font-medium">{title}</p>
            {subtitle && (
              <p className="mt-1.5 font-heading text-[18px] font-medium text-primary">
                {subtitle}
              </p>
            )}
          </div>
          <div className="w-[20%]">
            <p className="text-right font-heading text-base text-text-light">
              {period}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="px-2.5 py-2.5">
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
              className="mt-2 inline-block rounded-[7px] bg-primary/50 px-2.5 py-2 text-sm font-heading text-text transition-colors hover:bg-primary/70"
            >
              {link.label}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
