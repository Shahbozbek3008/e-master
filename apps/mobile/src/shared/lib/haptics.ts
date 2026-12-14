import * as Haptics from 'expo-haptics';

const safe = (effect: () => Promise<void>) => () => {
  effect().catch(() => undefined);
};

export const haptics = {
  selection: safe(() => Haptics.selectionAsync()),
  success: safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  error: safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)),
  light: safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  impact: safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
};
