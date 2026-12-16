import { REPORT_REASONS, type ReportReason, type ReportTarget } from '@e-master/api';
import { useMutation } from '@tanstack/react-query';
import { Check } from 'lucide-react-native';
import { useState, type RefObject } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { api, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { icon, radius, space, useColors } from '@/shared/theme';
import { Button, Sheet, Tap, Text, TextField, toast, type SheetHandle } from '@/shared/ui';

type ReportSheetProps = { ref: RefObject<SheetHandle | null>; target: { type: ReportTarget; id: string; name: string } };

const COMMENT_MAX = 500;

export function ReportSheet({ ref, target }: ReportSheetProps) {
  const t = useTranslations();
  const colors = useColors();
  const errorMessage = useErrorMessage();
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [comment, setComment] = useState('');

  const reset = () => {
    setReason(null);
    setComment('');
  };

  const submit = useMutation({
    mutationFn: (picked: ReportReason) => api().reports.create({ targetType: target.type, targetId: target.id, reason: picked, comment: comment.trim() || null }),
    onSuccess: () => {
      haptics.success();
      ref.current?.close();
      toast(t('report.sent'));
    },
    onError: (error) => toast(errorMessage(error)),
  });

  return (
    <Sheet ref={ref} title={t('report.title')} subtitle={t('report.description', { name: target.name })} onClose={reset}>
      <View accessibilityRole="radiogroup" style={styles.list}>
        {REPORT_REASONS.map((item) => {
          const selected = item === reason;
          return (
            <Tap
              key={item}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              onPress={() => {
                haptics.selection();
                setReason(item);
              }}
              style={styles.row}
            >
              <Text variant="bodyLarge" style={styles.label}>
                {t(`reportReasons.${item}`)}
              </Text>
              {selected && <Check size={icon.size.lg} color={colors.accentText} strokeWidth={icon.stroke.strong} />}
            </Tap>
          );
        })}
      </View>
      <View style={styles.footer}>
        <TextField inSheet multiline maxLength={COMMENT_MAX} value={comment} onChangeText={setComment} placeholder={t('report.commentPlaceholder')} />
        <Button label={t('report.submit')} block disabled={!reason} loading={submit.isPending} onPress={() => reason && submit.mutate(reason)} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: space[2] },
  row: { minHeight: 52, paddingHorizontal: space[3], borderRadius: radius.xl, flexDirection: 'row', alignItems: 'center', gap: space[3], overflow: 'hidden' },
  label: { flex: 1 },
  footer: { paddingHorizontal: space[4], paddingTop: space[2], gap: space[3] },
});
