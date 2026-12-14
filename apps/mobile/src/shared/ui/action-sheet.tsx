import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { ActionSheetIOS, StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { isIOS, radius, space, useColors, useTheme } from '@/shared/theme';
import { Sheet, type SheetHandle } from './sheet';
import { Tap } from './tap';
import { Text } from './text';

export type ActionOption = { label: string; icon?: (color: string) => ReactNode; destructive?: boolean; onPress: () => void };

export type ActionSheetConfig = { title?: string; message?: string; options: ActionOption[] };

const ActionSheetContext = createContext<(config: ActionSheetConfig) => void>(() => undefined);

export const useActionSheet = () => useContext(ActionSheetContext);

export function ActionSheetProvider({ children }: { children: ReactNode }) {
  const t = useTranslations('common');
  const { scheme } = useTheme();
  const sheet = useRef<SheetHandle>(null);
  const pending = useRef<(() => void) | null>(null);
  const [config, setConfig] = useState<ActionSheetConfig | null>(null);

  const show = useCallback(
    (next: ActionSheetConfig) => {
      if (isIOS) {
        const destructiveButtonIndex = next.options.flatMap((option, index) => (option.destructive ? [index] : []));
        ActionSheetIOS.showActionSheetWithOptions(
          {
            title: next.title,
            message: next.message,
            options: [...next.options.map((option) => option.label), t('cancel')],
            cancelButtonIndex: next.options.length,
            destructiveButtonIndex,
            userInterfaceStyle: scheme,
          },
          (index) => next.options[index]?.onPress(),
        );
        return;
      }
      setConfig(next);
      requestAnimationFrame(() => sheet.current?.open());
    },
    [scheme, t],
  );

  const choose = (option: ActionOption) => {
    pending.current = option.onPress;
    sheet.current?.close();
  };

  const value = useMemo(() => show, [show]);

  return (
    <ActionSheetContext.Provider value={value}>
      {children}
      {!isIOS && (
        <Sheet
          ref={sheet}
          title={config?.title}
          subtitle={config?.message}
          onClose={() => {
            const run = pending.current;
            pending.current = null;
            run?.();
          }}
        >
          <View style={styles.list}>
            {config?.options.map((option) => (
              <ActionRow key={option.label} option={option} onPress={() => choose(option)} />
            ))}
          </View>
        </Sheet>
      )}
    </ActionSheetContext.Provider>
  );
}

function ActionRow({ option, onPress }: { option: ActionOption; onPress: () => void }) {
  const colors = useColors();
  const tint = option.destructive ? colors.bad : colors.fg;
  return (
    <Tap accessibilityRole="button" onPress={onPress} style={styles.row}>
      {option.icon?.(option.destructive ? colors.bad : colors.fg2)}
      <Text variant="bodyLarge" style={{ color: tint }}>
        {option.label}
      </Text>
    </Tap>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: space[2] },
  row: { minHeight: 52, paddingHorizontal: space[3], borderRadius: radius.xl, flexDirection: 'row', alignItems: 'center', gap: space[4], overflow: 'hidden' },
});
