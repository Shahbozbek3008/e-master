"use client";

import { AuthDialog, AuthProvider, AuthUrlTrigger, type GoogleAuthConfig } from "@/features/auth";
import { RegionProvider } from "@/shared/region";
import { ProgressProvider } from "@bprogress/next/app";
import type { RegionSlug, SessionUser } from "@e-master/api";
import { MotionProvider, Toaster, UiTextProvider } from "@e-master/ui";
import { useTranslations } from "next-intl";
import { Suspense, useMemo, type ReactNode } from "react";

interface ProvidersProps {
  viewer: SessionUser | null;
  region: RegionSlug;
  district: string;
  google: GoogleAuthConfig;
  children: ReactNode;
}

interface UITextBridgeProps {
  children: ReactNode;
}

function UiTextBridge({ children }: UITextBridgeProps) {
  const t = useTranslations("ui");
  const value = useMemo(
    () => ({
      close: t("close"),
      clear: t("clear"),
      toggleTheme: t("toggleTheme"),
      previous: t("previous"),
      next: t("next"),
      gallery: t("gallery"),
      search: t("search"),
      noResults: t("noResults"),
    }),
    [t],
  );
  return <UiTextProvider value={value}>{children}</UiTextProvider>;
}

export function Providers({
  viewer,
  region,
  district,
  google,
  children,
}: ProvidersProps) {
  return (
    <ProgressProvider
      color="var(--accent)"
      height="2px"
      options={{ showSpinner: false }}
      delay={120}
      shallowRouting
    >
      <MotionProvider>
        <UiTextBridge>
          <RegionProvider initial={region} initialDistrict={district}>
            <AuthProvider viewer={viewer}>
              {children}
              <AuthDialog google={google} />
              <Suspense>
                <AuthUrlTrigger />
              </Suspense>
              <Toaster />
            </AuthProvider>
          </RegionProvider>
        </UiTextBridge>
      </MotionProvider>
    </ProgressProvider>
  );
}
