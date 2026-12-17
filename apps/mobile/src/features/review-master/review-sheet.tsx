import type { Review } from '@e-master/api';
import { REVIEW_TEXT_MAX, REVIEW_TEXT_MIN } from '@e-master/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type RefObject } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { api, queryKeys, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { space } from '@/shared/theme';
import { Button, Sheet, TextField, toast, type SheetHandle } from '@/shared/ui';
import { reviewSchema, type ReviewFormInput, type ReviewFormValues } from './schema';
import { ScorePicker } from './score-picker';

type ReviewSheetProps = { ref: RefObject<SheetHandle | null>; masterId: string; masterName: string; myReview: Review | null };

const formOf = (review: Review | null): ReviewFormInput => ({ score: review?.score ?? null, text: review?.text ?? '' });

/** Write or edit the viewer's one review of a master. The server decides who may; this sheet only opens for them. */
export function ReviewSheet({ ref, masterId, masterName, myReview }: ReviewSheetProps) {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const errorMessage = useErrorMessage();
  const editing = myReview !== null;
  const { control, handleSubmit, reset } = useForm<ReviewFormInput, unknown, ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: formOf(myReview),
    mode: 'onSubmit',
  });

  const save = useMutation({
    mutationFn: (values: ReviewFormValues) => api().masters.review(masterId, values),
    onSuccess: () => {
      haptics.success();
      ref.current?.close();
      toast(editing ? t('app.reviews.updated') : t('app.reviews.saved'));
      // The rating shows on catalog cards, the profile and the review list.
      void queryClient.invalidateQueries({ queryKey: queryKeys.masters.all });
    },
    onError: (error) => toast(errorMessage(error)),
  });

  const submit = handleSubmit(
    (values) => save.mutate(values),
    () => haptics.error(),
  );

  return (
    <Sheet ref={ref} title={editing ? t('app.reviews.sheetEditTitle') : t('app.reviews.sheetTitle')} subtitle={masterName} onClose={() => reset(formOf(myReview))}>
      <View style={styles.body}>
        <Controller
          control={control}
          name="score"
          render={({ field, fieldState }) => <ScorePicker value={field.value} onChange={field.onChange} error={fieldState.error ? t('app.reviews.errorScore') : undefined} />}
        />
        <Controller
          control={control}
          name="text"
          render={({ field, fieldState }) => (
            <TextField
              inSheet
              multiline
              label={t('app.reviews.textLabel')}
              placeholder={t('app.reviews.textPlaceholder')}
              hint={t('app.reviews.textHint')}
              maxLength={REVIEW_TEXT_MAX}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error ? t('app.reviews.errorText', { min: REVIEW_TEXT_MIN }) : undefined}
            />
          )}
        />
        <Button label={t('app.reviews.submit')} block loading={save.isPending} onPress={() => void submit()} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  body: { paddingHorizontal: space[5], paddingTop: space[2], gap: space[5] },
});
