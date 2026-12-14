import { CATEGORY_ICONS, type JobDetail, type JobInput } from '@e-master/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router, usePreventRemove } from 'expo-router';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslations } from 'use-intl';
import { useCategoryOptions, type CategoryValue } from '@/entities/category';
import { MediaGrid, useMediaUploads } from '@/features/media-upload';
import { api, queryKeys, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { space, useColors } from '@/shared/theme';
import { Button, PathIcon, Section, SelectField, SelectSheet, Text, TextField, toast, useSheet } from '@/shared/ui';
import { jobDraft } from './draft';
import { LocationPicker } from './location-picker';
import { ADDRESS_MAX, BUDGET_MAX, DESCRIPTION_MAX, EMPTY_JOB_FORM, jobFormSchema, PHOTOS_MAX, TITLE_MAX, type JobFormInput, type JobFormValues } from './schema';

type PostJobFormProps = { job?: JobDetail };

const toForm = (job: JobDetail): JobFormInput => ({
  category: job.category,
  title: job.title,
  description: job.description ?? '',
  budget: job.budget ?? '',
  address: job.address ?? '',
  location: job.location,
});

const toInput = (values: JobFormValues, mediaIds: string[]): JobInput => ({
  category: values.category,
  title: values.title,
  description: values.description || null,
  budget: values.budget || null,
  address: values.address || null,
  location: values.location,
  mediaIds,
});

export function PostJobForm({ job }: PostJobFormProps) {
  const t = useTranslations();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const errorMessage = useErrorMessage();
  const categorySheet = useSheet();
  const categories = useCategoryOptions({ withAll: false });
  const editing = !!job;
  const [draft] = useState(() => (editing ? null : jobDraft.read()));
  const [leaving, setLeaving] = useState(false);
  const uploads = useMediaUploads(job?.media ?? draft?.media ?? []);
  const [initialMedia] = useState(() => (job?.media ?? draft?.media ?? []).map((media) => media.id).join());

  const form = useForm<JobFormInput, unknown, JobFormValues>({
    resolver: zodResolver(jobFormSchema),
    defaultValues: job ? toForm(job) : (draft?.values ?? EMPTY_JOB_FORM),
    mode: 'onTouched',
  });
  const { control, handleSubmit, formState, getValues } = form;
  const dirty = formState.isDirty || uploads.mediaIds.join() !== initialMedia || uploads.items.length !== uploads.mediaIds.length;

  const save = useMutation({
    mutationFn: (input: JobInput) => (job ? api().jobs.update(job.id, input) : api().jobs.create(input)),
    onSuccess: () => {
      setLeaving(true);
      jobDraft.clear();
      haptics.success();
      void queryClient.invalidateQueries({ queryKey: queryKeys.jobs.all });
      toast(editing ? t('postJob.updated') : t('app.postJob.submitted'));
    },
    onError: (error) => toast(errorMessage(error)),
  });

  usePreventRemove(dirty && !leaving && !save.isPending, ({ repeat }) => {
    const leave = () => {
      setLeaving(true);
      repeat();
    };
    if (editing) {
      Alert.alert(t('app.masterProfile.unsaved'), undefined, [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('app.postJob.draftDiscard'), style: 'destructive', onPress: leave },
      ]);
      return;
    }
    Alert.alert(t('app.postJob.draftTitle'), undefined, [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('app.postJob.draftDiscard'),
        style: 'destructive',
        onPress: () => {
          jobDraft.clear();
          leave();
        },
      },
      {
        text: t('app.postJob.draftSave'),
        onPress: () => {
          jobDraft.write({ values: getValues(), media: uploads.media });
          leave();
        },
      },
    ]);
  });

  useEffect(() => {
    if (!save.isSuccess) return;
    router.back();
    if (!editing) router.navigate('/account');
  }, [editing, save.isSuccess]);

  const submit = handleSubmit(
    (values) => {
      if (uploads.uploading > 0) {
        toast(t('app.postJob.uploadPending'));
        return;
      }
      if (uploads.failed > 0) {
        toast(t('app.postJob.uploadFailed'));
        return;
      }
      save.mutate(toInput(values, uploads.mediaIds));
    },
    () => haptics.error(),
  );

  const fieldError = (code: string | undefined) =>
    code === 'category' ? t('app.postJob.pickCategory') : code === 'title' ? t('app.postJob.errorTitle') : code === 'pin' ? t('postJob.errorPin') : code ? t('errors.VALIDATION') : undefined;

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.root, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" contentInsetAdjustmentBehavior="automatic" keyboardDismissMode="interactive">
        {editing && (
          <Text variant="footnote" tone="fg2">
            {t('postJob.editLead')}
          </Text>
        )}
        <Section title={t('app.postJob.category')}>
          <Controller
            control={control}
            name="category"
            render={({ field, fieldState }) => (
              <>
                <SelectField
                  label={t('filters.category')}
                  value={field.value ? t(`categories.${field.value}`) : null}
                  placeholder={t('app.postJob.pickCategory')}
                  icon={field.value ? <PathIcon d={CATEGORY_ICONS[field.value]} color={colors.accentText} /> : undefined}
                  error={fieldError(fieldState.error?.message)}
                  onPress={() => categorySheet.current?.open()}
                />
                <SelectSheet<CategoryValue>
                  ref={categorySheet}
                  title={t('app.postJob.category')}
                  options={categories}
                  value={field.value}
                  searchable
                  onSelect={(value) => value !== 'all' && field.onChange(value)}
                  onClose={field.onBlur}
                />
              </>
            )}
          />
        </Section>
        <Section title={t('app.postJob.about')}>
          <Controller
            control={control}
            name="title"
            render={({ field, fieldState }) => (
              <TextField
                label={t('postJob.titleLabel')}
                placeholder={t('postJob.titlePlaceholder')}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                maxLength={TITLE_MAX}
                error={fieldError(fieldState.error?.message)}
                returnKeyType="next"
              />
            )}
          />
          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <TextField
                label={t('postJob.descriptionLabel')}
                optionalLabel={t('ui.optional')}
                placeholder={t('postJob.descriptionPlaceholder')}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                maxLength={DESCRIPTION_MAX}
                multiline
              />
            )}
          />
          <View style={styles.photosHead}>
            <Text variant="label" tone="fg2">
              {t('app.postJob.photos')}
            </Text>
            <Text variant="caption" tone="fg3" tabular>
              {t('app.postJob.photosCount', { count: uploads.items.length, max: PHOTOS_MAX })}
            </Text>
          </View>
          <MediaGrid uploads={uploads} max={PHOTOS_MAX} />
        </Section>
        <Section title={t('app.postJob.location')}>
          <Controller
            control={control}
            name="location"
            render={({ field, fieldState }) => <LocationPicker value={field.value} onChange={field.onChange} error={fieldError(fieldState.error?.message)} />}
          />
          <Controller
            control={control}
            name="address"
            render={({ field }) => (
              <TextField
                label={t('postJob.addressLabel')}
                optionalLabel={t('ui.optional')}
                placeholder={t('postJob.addressPlaceholder')}
                hint={t('postJob.addressNote')}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                maxLength={ADDRESS_MAX}
              />
            )}
          />
        </Section>
        <Controller
          control={control}
          name="budget"
          render={({ field }) => (
            <TextField
              label={t('postJob.budgetLabel')}
              optionalLabel={t('ui.optional')}
              placeholder={t('postJob.budgetPlaceholder')}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              maxLength={BUDGET_MAX}
            />
          )}
        />
        {!editing && (
          <Text variant="footnote" tone="fg3">
            {t('app.postJob.reviewNote')}
          </Text>
        )}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16), borderTopColor: colors.line, backgroundColor: colors.bg }]}>
        <Button
          label={editing ? t('postJob.saveChanges') : t('app.postJob.publish')}
          block
          loading={save.isPending}
          disabled={editing && !dirty}
          onPress={() => void submit()}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: space[4], gap: space[7], paddingBottom: space[8] },
  photosHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: space[1] },
  footer: { paddingHorizontal: space[4], paddingTop: space[2.5], borderTopWidth: StyleSheet.hairlineWidth },
});
