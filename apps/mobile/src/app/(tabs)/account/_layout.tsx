import { useRole } from "@/entities/session";
import { icon, isIOS, useColors } from "@/shared/theme";
import { IconButton, useStackOptions } from "@/shared/ui";
import { router, Stack } from "expo-router";
import { Bell } from "lucide-react-native";
import { useTranslations } from "use-intl";

export default function AccountStack() {
  const t = useTranslations("app");
  const colors = useColors();
  const role = useRole();
  const options = useStackOptions();
  const title =
    role === "MASTER"
      ? t("tabs.myProfile")
      : role === "USER"
        ? t("tabs.myJobs")
        : t("tabs.guest");

  return (
    <Stack screenOptions={options}>
      <Stack.Screen
        name="index"
        options={{
          title,
          headerLargeTitle: isIOS,
          headerRight: role
            ? () => (
                <IconButton
                  label={t("notifications.open")}
                  onPress={() => router.push("/notifications")}
                >
                  <Bell size={icon.size.xl} color={colors.fg} />
                </IconButton>
              )
            : undefined,
        }}
      />
    </Stack>
  );
}
