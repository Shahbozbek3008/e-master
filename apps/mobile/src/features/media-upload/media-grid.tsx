import {
  icon,
  makeStyles,
  media,
  radius,
  space,
  touchSlop,
  useColors,
} from "@/shared/theme";
import { MediaImage, Tap, Text, toast, useActionSheet } from "@/shared/ui";
import { Camera, ImagePlus, RotateCw, X } from "lucide-react-native";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useTranslations } from "use-intl";
import { pickMedia, type MediaSource } from "./pick";
import type { MediaUploads } from "./use-media-uploads";

const COLUMNS = 4;
const GAP = 8;
const REMOVE_SIZE = 22;
const REMOVE_SLOP = touchSlop(REMOVE_SIZE, REMOVE_SIZE);

type MediaGridProps = { uploads: MediaUploads; max: number; videos?: boolean };

export function MediaGrid({ uploads, max, videos }: MediaGridProps) {
  const t = useTranslations();
  const colors = useColors();
  const styles = useStyles();
  const showActions = useActionSheet();
  const [width, setWidth] = useState(0);
  const left = max - uploads.items.length;
  const cell = { width: width ? (width - GAP * (COLUMNS - 1)) / COLUMNS : 0 };

  const pick = async (source: MediaSource) => {
    const result = await pickMedia(source, { limit: left, videos });
    if (result === "denied") {
      toast(t("app.media.denied"));
      return;
    }
    uploads.add(result);
  };

  const openPicker = () =>
    showActions({
      options: [
        {
          label: t("app.postJob.camera"),
          icon: (color) => <Camera size={icon.size.xl} color={color} />,
          onPress: () => void pick("camera"),
        },
        {
          label: t("app.postJob.library"),
          icon: (color) => <ImagePlus size={icon.size.xl} color={color} />,
          onPress: () => void pick("library"),
        },
      ],
    });

  return (
    <View
      style={styles.grid}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {uploads.items.map((item) => (
        <View key={item.key} style={[styles.cell, cell]}>
          <MediaImage
            source={{ uri: item.preview }}
            style={StyleSheet.absoluteFill}
          />
          {item.status === "uploading" && (
            <View style={styles.veil}>
              <ActivityIndicator color={media.fg} />
            </View>
          )}
          {item.status === "failed" && (
            <Tap
              accessibilityRole="button"
              accessibilityLabel={t("app.postJob.uploadRetry")}
              onPress={() => uploads.retry(item.key)}
              style={styles.veil}
            >
              <RotateCw size={icon.size.lg} color={media.fg} />
            </Tap>
          )}
          <Tap
            accessibilityRole="button"
            accessibilityLabel={t("postJob.removePhoto")}
            hitSlop={REMOVE_SLOP}
            onPress={() => uploads.remove(item.key)}
            style={styles.remove}
          >
            <X size={icon.size.xs} color={media.fg} strokeWidth={icon.stroke.strong} />
          </Tap>
        </View>
      ))}
      {left > 0 && (
        <Tap
          accessibilityRole="button"
          accessibilityLabel={t("app.postJob.add")}
          onPress={openPicker}
          style={[styles.cell, cell, styles.add]}
        >
          <ImagePlus size={icon.size.xl} color={colors.fg2} />
          <Text variant="caption" tone="fg2">
            {t("app.postJob.add")}
          </Text>
        </Tap>
      )}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  grid: { flexDirection: "row" as const, flexWrap: "wrap" as const, gap: GAP },
  cell: {
    aspectRatio: 1,
    borderRadius: radius.xl,
    overflow: "hidden" as const,
    backgroundColor: colors.s3,
  },
  add: {
    borderWidth: 1,
    borderStyle: "dashed" as const,
    borderColor: colors.line2,
    backgroundColor: colors.s1,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    gap: space[1],
  },
  veil: {
    ...StyleSheet.absoluteFill,
    backgroundColor: media.veil,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
  remove: {
    position: "absolute" as const,
    top: space[1],
    right: space[1],
    width: REMOVE_SIZE,
    height: REMOVE_SIZE,
    borderRadius: radius.pill,
    backgroundColor: media.scrim,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
}));
