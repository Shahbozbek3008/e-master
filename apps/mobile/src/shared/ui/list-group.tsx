import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { isIOS, makeStyles, useColors, type Colors } from '@/shared/theme';
import { Switch } from './switch';
import { Tap } from './tap';
import { Text } from './text';

export type TileTint = 'accent' | 'blue' | 'green' | 'gray' | 'red' | 'purple';

const ON_TILE = '#FFFFFF';

const TILES: Record<TileTint, (colors: Colors) => [string, string]> = {
  accent: (colors) => [colors.accent, colors.onAccent],
  blue: () => ['#3B82F6', ON_TILE],
  green: () => ['#34A853', ON_TILE],
  gray: () => ['#8E8E93', ON_TILE],
  red: () => ['#E5484D', ON_TILE],
  purple: () => ['#8B5CF6', ON_TILE],
};

const ROW_HEIGHT = isIOS ? 46 : 52;
const TILE = 30;
const TILE_ICON = 17;
const ROW_PADDING = 14;
const ROW_GAP = 12;

type ListGroupProps = { title?: string; children: ReactNode; footer?: string };

export function ListGroup({ title, children, footer }: ListGroupProps) {
  const styles = useStyles();
  const rows = Children.toArray(children).filter(Boolean);
  return (
    <View style={styles.group}>
      {title && (
        <Text variant="footnote" tone="fg3" style={styles.title} accessibilityRole="header">
          {title}
        </Text>
      )}
      <View style={styles.card}>
        {rows.map((row, index) => (
          <Fragment key={index}>
            {index > 0 && <View style={styles.separator} />}
            {row}
          </Fragment>
        ))}
      </View>
      {footer && (
        <Text variant="caption" tone="fg3" style={styles.footer}>
          {footer}
        </Text>
      )}
    </View>
  );
}

type ListRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  icon?: LucideIcon;
  tint?: TileTint;
  destructive?: boolean;
  toggle?: { value: boolean; onChange: (value: boolean) => void };
  onPress?: () => void;
};

export function ListRow({ title, subtitle, value, icon: Icon, tint = 'gray', destructive, toggle, onPress }: ListRowProps) {
  const colors = useColors();
  const styles = useStyles();
  const [tileBg, tileFg] = destructive ? [colors.badSoft, colors.bad] : TILES[tint](colors);
  const press = toggle ? () => toggle.onChange(!toggle.value) : onPress;
  const content = (
    <>
      {Icon && (
        <View style={[styles.tile, { backgroundColor: tileBg }]}>
          <Icon size={TILE_ICON} color={tileFg} strokeWidth={1.9} />
        </View>
      )}
      <View style={styles.text}>
        <Text variant="bodyLarge" tone={destructive ? 'bad' : 'fg'} numberOfLines={1}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="caption" tone="fg3" numberOfLines={2}>
            {subtitle}
          </Text>
        )}
      </View>
      {value && (
        <Text variant="body" tone="fg3" numberOfLines={1} style={styles.value}>
          {value}
        </Text>
      )}
      {toggle && <Switch value={toggle.value} onChange={toggle.onChange} label={title} />}
      {onPress && !toggle && !destructive && <ChevronRight size={18} color={colors.fg3} strokeWidth={1.8} />}
    </>
  );
  if (!press) return <View style={styles.row}>{content}</View>;
  return (
    <Tap
      accessibilityRole={toggle ? 'switch' : 'button'}
      accessibilityState={toggle ? { checked: toggle.value } : undefined}
      accessibilityLabel={value ? `${title}: ${value}` : title}
      onPress={press}
      style={styles.row}
    >
      {content}
    </Tap>
  );
}

const useStyles = makeStyles((colors) =>
  StyleSheet.create({
    group: { marginHorizontal: 16, marginBottom: 24 },
    title: { paddingHorizontal: 16, paddingBottom: 6 },
    card: { borderRadius: 12, backgroundColor: colors.s1, overflow: 'hidden' },
    separator: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line2, marginLeft: ROW_PADDING + TILE + ROW_GAP },
    footer: { paddingHorizontal: 16, paddingTop: 6 },
    row: { minHeight: ROW_HEIGHT, paddingHorizontal: ROW_PADDING, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: ROW_GAP },
    tile: { width: TILE, height: TILE, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    text: { flex: 1, minWidth: 0 },
    value: { flexShrink: 1, maxWidth: '50%' },
  }),
);
