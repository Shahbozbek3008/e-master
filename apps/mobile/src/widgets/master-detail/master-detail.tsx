import type { MasterDetail } from '@e-master/api';
import { Stack } from 'expo-router';
import { BadgeCheck, Check, Flag, Share2 } from 'lucide-react-native';
import { useRef } from 'react';
import { Pressable, ScrollView, type ScrollViewInstance, StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { MasterAvailability, MasterRating } from '@/entities/master';
import { useRequireAuth, useSession } from '@/entities/session';
import { ContactBar, useMarkContacted } from '@/features/contact';
import { ReportSheet } from '@/features/report';
import { ReviewSheet } from '@/features/review-master';
import { useShare } from '@/features/share';
import { usePrice } from '@/shared/i18n';
import { openGallery } from '@/shared/lib/open-gallery';
import { useNow } from '@/shared/lib/use-now';
import { icon, radius, space, surface, touchSlop, useColors } from '@/shared/theme';
import { Avatar, BOTTOM_BAR_HEIGHT, Button, Chip, IconButton, MediaPager, Section, Text, useSheet } from '@/shared/ui';
import { ReviewsSection } from './reviews-section';
import { useMasterTerms } from './use-master-terms';

const PAGER_HEIGHT = 300;
const RATING_SLOP = touchSlop(20);

export function MasterDetailView({ master }: { master: MasterDetail }) {
  const t = useTranslations();
  const colors = useColors();
  const price = usePrice();
  const now = useNow();
  const share = useShare();
  const requireAuth = useRequireAuth();
  const guest = useSession((state) => state.status !== 'authed');
  const reportSheet = useSheet();
  const reviewSheet = useSheet();
  const markContacted = useMarkContacted();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const reviewsY = useRef(0);
  const { highlights, overview, areas } = useMasterTerms(master, now);
  const category = t(`categories.${master.category}`);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <Stack.Screen
        options={{
          title: master.name,
          headerRight: () => (
            <IconButton label={t('app.share.action')} onPress={() => share.master(master)}>
              <Share2 size={icon.size.lg} color={colors.accentText} />
            </IconButton>
          ),
        }}
      />
      <ScrollView ref={scrollRef} contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ paddingBottom: BOTTOM_BAR_HEIGHT + 48 }}>
        {master.media.length > 0 && <MediaPager media={master.media} height={PAGER_HEIGHT} onOpen={(index) => openGallery(master.media, index)} openLabel={t('app.gallery.open')} />}
        <View style={styles.body}>
          <View style={styles.identity}>
            <Avatar name={master.name} seed={master.id} size={56} />
            <View style={styles.identityText}>
              <Text variant="h2" accessibilityRole="header">
                {master.name}
              </Text>
              {master.rating !== undefined && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityHint={t('app.reviews.title')}
                  hitSlop={RATING_SLOP}
                  onPress={() => scrollRef.current?.scrollTo({ y: reviewsY.current, animated: true })}
                  style={styles.rating}
                >
                  <MasterRating rating={master.rating} />
                </Pressable>
              )}
              <Text variant="callout" tone="fg2">
                {category} · {t('common.experience', { years: master.experience })}
              </Text>
            </View>
          </View>
          <View style={styles.badges}>
            {master.verified && (
              <View style={styles.verified} accessibilityLabel={t('master.verifiedHint')}>
                <BadgeCheck size={icon.size.sm} color={colors.ok} />
                <Text variant="footnote" weight="medium" tone="ok">
                  {t('master.verified')}
                </Text>
              </View>
            )}
            <MasterAvailability busy={master.busy} />
          </View>
          {master.busy && (
            <Text variant="footnote" tone="fg2">
              {t('master.busyNote')}
            </Text>
          )}

          {master.skills.length > 0 && (
            <Section title={t('master.skills')}>
              <View style={styles.chips}>
                {master.skills.map((skill) => (
                  <Chip key={skill} label={skill} />
                ))}
              </View>
            </Section>
          )}

          {highlights.length > 0 && (
            <View style={[styles.highlights, surface(colors)]}>
              {highlights.map((item, index) => (
                <View key={item.key} style={[styles.highlight, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line }]}>
                  <Text variant="callout" weight="semibold">
                    {item.title}
                  </Text>
                  <Text variant="footnote" tone="fg3">
                    {item.text}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {master.services.length > 0 && (
            <Section title={t('master.prices')}>
              {master.services.map((service) => (
                <View key={service.id} style={[styles.service, { borderBottomColor: colors.line }]}>
                  <Text variant="body" style={styles.serviceTitle}>
                    {service.title}
                  </Text>
                  <Text variant="body" weight="semibold" tabular>
                    {price.perUnit(service.price, service.unit)}
                  </Text>
                </View>
              ))}
            </Section>
          )}

          {master.about.trim().length > 0 && (
            <Section title={t('master.about')}>
              <Text variant="bodyLarge" tone="fg2">
                {master.about}
              </Text>
            </Section>
          )}

          <Section title={t('master.details')}>
            {overview.map((line) => (
              <View key={line} style={styles.overview}>
                <Check size={icon.size.sm} color={colors.ok} style={styles.overviewIcon} />
                <Text variant="body" style={styles.overviewText}>
                  {line}
                </Text>
              </View>
            ))}
          </Section>

          <Section title={t('master.ovAreas')}>
            <Text variant="body" tone="fg2">
              {areas}
            </Text>
          </Section>

          <View onLayout={(event) => (reviewsY.current = event.nativeEvent.layout.y)}>
            <ReviewsSection master={master} now={now} onWrite={() => reviewSheet.current?.open()} />
          </View>

          <Button
            label={t('master.report')}
            variant="ghost"
            compact
            icon={<Flag size={icon.size.sm} color={colors.fg2} />}
            onPress={() => requireAuth('report', () => reportSheet.current?.open())}
            style={styles.report}
          />
        </View>
      </ScrollView>
      <ContactBar
        caption={t('app.contact.priceFrom')}
        value={price.perUnit(master.priceFrom, master.priceUnit)}
        contact={master.contact}
        locked={guest}
        revealLabel={t('master.revealPhone')}
        onReveal={() => requireAuth('reveal-phone')}
        onContact={() => markContacted(master.id)}
      />
      {master.reviewAccess === 'ALLOWED' && <ReviewSheet ref={reviewSheet} masterId={master.id} masterName={master.name} myReview={master.myReview ?? null} />}
      <ReportSheet ref={reportSheet} target={{ type: 'MASTER', id: master.id, name: master.name }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { padding: space[4], gap: space[6] },
  identity: { flexDirection: 'row', alignItems: 'center', gap: space[3.5] },
  identityText: { flex: 1, gap: space[0.5] },
  rating: { alignSelf: 'flex-start' },
  badges: { flexDirection: 'row', alignItems: 'center', gap: space[3], flexWrap: 'wrap', marginTop: -space[3] },
  verified: { flexDirection: 'row', alignItems: 'center', gap: space[1] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  highlights: { borderRadius: radius.xxl, borderWidth: 1, overflow: 'hidden' },
  highlight: { paddingHorizontal: space[3.5], paddingVertical: space[3], gap: space[0.5] },
  service: { flexDirection: 'row', alignItems: 'baseline', gap: space[3], paddingVertical: space[2.5], borderBottomWidth: StyleSheet.hairlineWidth },
  serviceTitle: { flex: 1 },
  overview: { flexDirection: 'row', gap: space[2.5] },
  overviewIcon: { marginTop: 3 },
  overviewText: { flex: 1 },
  report: { alignSelf: 'flex-start', marginLeft: -space[3] },
});
