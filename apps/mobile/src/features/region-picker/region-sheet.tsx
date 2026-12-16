import { ALL_DISTRICTS, DISTRICTS, districtsOf, REGION_SLUGS, type RegionSlug } from '@e-master/api';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { Check, ChevronLeft, ChevronRight, Search } from 'lucide-react-native';
import { useState, type ReactNode, type RefObject } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocale, useTranslations } from 'use-intl';
import { regionLabel, useDistrictKindLabel, useLocation } from '@/entities/district';
import { useFilters } from '@/features/catalog-filters';
import { haptics } from '@/shared/lib/haptics';
import { icon, radius, size, space, textStyle, useColors } from '@/shared/theme';
import { Sheet, Tap, Text, type SheetHandle } from '@/shared/ui';

const MAX_RESULTS = 40;

const normalize = (value: string) => value.toLocaleLowerCase().replace(/[‘’ʻʼ'`]/g, '');

type RowProps = { title: string; subtitle?: string; selected?: boolean; next?: boolean; onPress: () => void };

function Row({ title, subtitle, selected, next, onPress }: RowProps) {
  const colors = useColors();
  return (
    <Tap
      accessibilityRole={next ? 'button' : 'radio'}
      accessibilityState={next ? undefined : { checked: !!selected }}
      onPress={onPress}
      style={[styles.row, selected && { backgroundColor: colors.accentSoft }]}
    >
      <View style={styles.rowText}>
        <Text variant="bodyLarge" weight={selected ? 'semibold' : 'regular'} numberOfLines={1} style={{ color: selected ? colors.accentText : colors.fg }}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="footnote" tone="fg3" numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      {next ? <ChevronRight size={icon.size.md} color={colors.fg3} /> : selected && <Check size={icon.size.md} color={colors.accentText} strokeWidth={icon.stroke.strong} />}
    </Tap>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return (
    <Text variant="callout" tone="fg3" align="center" style={styles.empty}>
      {children}
    </Text>
  );
}

export function RegionSheet({ ref }: { ref: RefObject<SheetHandle | null> }) {
  const t = useTranslations('cityPicker');
  const locale = useLocale();
  const colors = useColors();
  const kindLabel = useDistrictKindLabel();
  const region = useLocation((state) => state.region);
  const district = useLocation((state) => state.district);
  const setLocation = useLocation((state) => state.setLocation);
  const followLocation = useFilters((state) => state.followLocation);
  const [query, setQuery] = useState('');
  const [view, setView] = useState<RegionSlug | null>(null);
  const term = normalize(query.trim());

  const apply = (nextRegion: RegionSlug, nextDistrict: string) => {
    haptics.selection();
    ref.current?.close();
    if (nextRegion === region && nextDistrict === district) return;
    setLocation(nextRegion, nextDistrict);
    followLocation(nextDistrict);
  };

  const open = (slug: RegionSlug) => {
    haptics.selection();
    setQuery('');
    setView(slug);
  };

  const regionResults = REGION_SLUGS.filter((slug) => normalize(regionLabel(slug, locale, 'full')).includes(term));
  const districtResults = term ? DISTRICTS.filter((item) => normalize(kindLabel(item.slug)).includes(term)).slice(0, MAX_RESULTS) : [];

  const search = (
    <View style={[styles.search, { backgroundColor: colors.s2, borderColor: colors.line2 }]}>
      <Search size={icon.size.sm} color={colors.fg3} />
      <BottomSheetTextInput
        value={query}
        onChangeText={setQuery}
        placeholder={t('search')}
        placeholderTextColor={colors.fg3}
        selectionColor={colors.accent}
        accessibilityLabel={t('search')}
        style={[textStyle('bodyLarge'), styles.searchInput, { color: colors.fg }]}
      />
    </View>
  );

  const body = term ? (
    regionResults.length + districtResults.length > 0 ? (
      <>
        {regionResults.map((slug) => (
          <Row key={slug} title={regionLabel(slug, locale, 'full')} next onPress={() => open(slug)} />
        ))}
        {districtResults.map((item) => (
          <Row
            key={item.slug}
            title={kindLabel(item.slug)}
            subtitle={regionLabel(item.region, locale, 'full')}
            selected={item.region === region && item.slug === district}
            onPress={() => apply(item.region, item.slug)}
          />
        ))}
      </>
    ) : (
      <Empty>{t('empty')}</Empty>
    )
  ) : view ? (
    <>
      <Tap accessibilityRole="button" onPress={() => setView(null)} style={styles.back}>
        <ChevronLeft size={icon.size.md} color={colors.fg2} />
        <Text variant="callout" weight="medium" tone="fg2">
          {t('back')}
        </Text>
        <Text variant="callout" tone="fg3">
          /
        </Text>
        <Text variant="callout" weight="semibold" numberOfLines={1} style={styles.backTitle}>
          {regionLabel(view, locale, 'full')}
        </Text>
      </Tap>
      <Row title={t('whole')} selected={view === region && district === ALL_DISTRICTS} onPress={() => apply(view, ALL_DISTRICTS)} />
      {districtsOf(view).map((item) => (
        <Row key={item.slug} title={kindLabel(item.slug)} selected={view === region && item.slug === district} onPress={() => apply(view, item.slug)} />
      ))}
    </>
  ) : (
    REGION_SLUGS.map((slug) => <Row key={slug} title={regionLabel(slug, locale, 'full')} subtitle={slug === region && district !== ALL_DISTRICTS ? kindLabel(district) : undefined} selected={slug === region} next onPress={() => open(slug)} />)
  );

  return (
    <Sheet
      ref={ref}
      title={t('title')}
      header={search}
      onClose={() => {
        setQuery('');
        setView(null);
      }}
    >
      <View style={styles.list}>{body}</View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  search: { marginHorizontal: space[4], marginBottom: space[2], height: 44, borderRadius: radius.xl, borderWidth: 1, paddingHorizontal: space[3], flexDirection: 'row', alignItems: 'center', gap: space[2] },
  searchInput: { flex: 1, padding: 0 },
  list: { paddingHorizontal: space[2] },
  row: { minHeight: 52, paddingHorizontal: space[3], paddingVertical: space[1.5], borderRadius: radius.xl, flexDirection: 'row', alignItems: 'center', gap: space[3], overflow: 'hidden' },
  rowText: { flex: 1, minWidth: 0 },
  back: { minHeight: size.touch, paddingHorizontal: space[2], flexDirection: 'row', alignItems: 'center', gap: space[1] },
  backTitle: { flex: 1 },
  empty: { paddingVertical: space[6] },
});
