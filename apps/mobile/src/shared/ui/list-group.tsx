import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { type Colors, icon, makeStyles, radius, size, space, surface, useColors } from '@/shared/theme';
import { Switch } from './switch';
import { Tap } from './tap';
import { Text } from './text';

export type TileTint = 'neutral' | 'accent' | 'blue' | 'green' | 'gray' | 'red' | 'purple';

const TILES: Record<TileTint, (colors: Colors) => [string, string]> = {
  neutral: (colors) => [colors.s3, colors.fg2],
  accent: (colors) => [colors.accent, colors.onAccent],
  blue: (colors) => [colors.tile.blue, colors.tile.fg],
  green: (colors) => [colors.tile.green, colors.tile.fg],
  gray: (colors) => [colors.tile.gray, colors.tile.fg],
  red: (colors) => [colors.tile.red, colors.tile.fg],
  purple: (colors) => [colors.tile.purple, colors.tile.fg],
};

const ROW_HEIGHT = size.row;
const TILE = 30;
const TILE_ICON = icon.size.md;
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
      <View style={styles.shell}>
        <View style={styles.card}>
          {rows.map((row, index) => (
            <Fragment key={index}>
              {index > 0 && <View style={styles.separator} />}
              {row}
            </Fragment>
          ))}
        </View>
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

export function ListRow({ title, subtitle, value, icon: Icon, tint = 'neutral', destructive, toggle, onPress }: ListRowProps) {
  const colors = useColors();
  const styles = useStyles();
  const [tileBg, tileFg] = destructive ? [colors.badSoft, colors.bad] : TILES[tint](colors);
  const press = toggle ? () => toggle.onChange(!toggle.value) : onPress;
  const content = (
    <>
      {Icon && (
        <View style={[styles.tile, { backgroundColor: tileBg }]}>
          <Icon size={TILE_ICON} color={tileFg} />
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
      {onPress && !toggle && !destructive && <ChevronRight size={icon.size.md} color={colors.fg3} />}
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
    group: { marginHorizontal: space[4], marginBottom: space[6] },
    title: { paddingHorizontal: space[4], paddingBottom: space[1.5] },
    shell: { ...surface(colors), borderRadius: radius.xxl },
    card: { borderRadius: radius.xxl - 1, overflow: 'hidden' },
    separator: { height: StyleSheet.hairlineWidth, backgroundColor: colors.line, marginLeft: ROW_PADDING + TILE + ROW_GAP },
    footer: { paddingHorizontal: space[4], paddingTop: space[1.5] },
    row: { minHeight: ROW_HEIGHT, paddingHorizontal: ROW_PADDING, paddingVertical: space[2], flexDirection: 'row', alignItems: 'center', gap: ROW_GAP },
    tile: { width: TILE, height: TILE, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
    text: { flex: 1, minWidth: 0 },
    value: { flexShrink: 1, maxWidth: '50%' },
  }),
);
