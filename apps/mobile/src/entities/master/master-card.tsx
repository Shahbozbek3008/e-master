import { formatNumber, type MasterSummary, type Service } from '@e-master/api';
import { MapPin, Play } from 'lucide-react-native';
import { memo, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { useDistrictLabel } from '@/entities/district';
import { icon, makeStyles, media, radius, space, useColors } from '@/shared/theme';
import { Avatar, Badge, Card, MediaImage, Text } from '@/shared/ui';
import { MasterRating } from './master-rating';

const THUMB = 68;
const SERVICES_SHOWN = 3;
const DOTS = '·'.repeat(80);

type MasterCardProps = { master: MasterSummary; onPress: (id: string) => void; action?: ReactNode };

function PriceRow({ service }: { service: Service }) {
  const t = useTranslations('common');
  const tu = useTranslations('units');
  const styles = useStyles();
  return (
    <View style={styles.priceRow}>
      <Text variant="footnote" tone="fg2" numberOfLines={1} style={styles.serviceTitle}>
        {service.title}
      </Text>
      <View style={styles.leader} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Text variant="caption" tone="fg3" numberOfLines={1} ellipsizeMode="clip" style={styles.dots}>
          {DOTS}
        </Text>
      </View>
      <Text variant="caption" tone="fg3">
        {t('priceFrom')}{' '}
        <Text variant="footnote" weight="semibold" tabular>
          {formatNumber(service.price)}
        </Text>{' '}
        {t('currencyPer', { unit: tu(service.unit) })}
      </Text>
    </View>
  );
}

export const MasterCard = memo(function MasterCard({ master, onPress, action }: MasterCardProps) {
  const t = useTranslations();
  const districtLabel = useDistrictLabel();
  const colors = useColors();
  const styles = useStyles();
  const cover = master.thumbs[0];
  const category = t(`categories.${master.category}`);
  const services: Service[] = master.services?.length
    ? master.services.slice(0, SERVICES_SHOWN)
    : [{ id: 'base', title: t('masters.basePrice'), price: master.priceFrom, unit: master.priceUnit }];

  return (
    <Card onPress={() => onPress(master.id)} accessibilityLabel={`${master.name}, ${category}`} padded>
      <View style={styles.header}>
        <View style={[styles.thumb, { borderColor: colors.line }]}>
          {cover ? (
            <>
              <MediaImage source={{ uri: cover.posterUrl ?? cover.url }} style={StyleSheet.absoluteFill} />
              {cover.kind === 'VIDEO' && <Play size={icon.size.md} color={media.fg} fill={media.fg} />}
            </>
          ) : (
            <Avatar name={master.name} seed={master.id} size={THUMB} radius={0} />
          )}
        </View>
        <View style={styles.identity}>
          <Text variant="body" weight="semibold" numberOfLines={1}>
            {master.name}
          </Text>
          {master.rating !== undefined && (
            <View style={styles.rating}>
              <MasterRating rating={master.rating} />
            </View>
          )}
          <Text variant="footnote" tone="fg2" numberOfLines={1}>
            {category}
          </Text>
          <View style={styles.areas}>
            <MapPin size={icon.size.xs} color={colors.fg3} />
            <Text variant="caption" tone="fg3" numberOfLines={1} style={styles.shrink}>
              {master.districts.map(districtLabel).join(', ')}
            </Text>
          </View>
        </View>
        {action}
      </View>
      <View style={styles.badges}>
        {master.busy ? <Badge label={t('masters.busy')} tone="muted" /> : <Badge label={t('masters.available')} tone="ok" dot />}
        <Badge label={t('common.experience', { years: master.experience })} tone="muted" />
      </View>
      <View style={styles.prices}>
        {services.map((service) => (
          <PriceRow key={service.id} service={service} />
        ))}
      </View>
    </Card>
  );
});

const useStyles = makeStyles((colors) => ({
  header: { flexDirection: 'row' as const, alignItems: 'flex-start' as const, gap: space[3] },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden' as const,
    backgroundColor: colors.s3,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  identity: { flex: 1, minWidth: 0, paddingTop: space[0.5] },
  rating: { marginVertical: space[0.5] },
  areas: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space[1], marginTop: space[1] },
  shrink: { flexShrink: 1 },
  badges: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space[1.5], marginTop: space[2.5], marginBottom: space[3] },
  prices: { gap: space[1.5], paddingTop: space[2.5], borderTopWidth: 1, borderTopColor: colors.line },
  priceRow: { flexDirection: 'row' as const, alignItems: 'baseline' as const, gap: space[2] },
  serviceTitle: { flexShrink: 1 },
  leader: { flex: 1, minWidth: 16, overflow: 'hidden' as const },
  dots: { letterSpacing: 1, opacity: 0.6 },
}));
