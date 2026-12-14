import { PAYMENT_METHODS, PRICE_UNITS, SPOKEN_LANGUAGES, WEEKDAYS, WORK_TERMS, type MyMasterProfile } from '@e-master/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';
import { Controller, useForm, type Control } from 'react-hook-form';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { CategoryIcon, useCategoryOptions, type CategoryValue } from '@/entities/category';
import { useDistrictOptions, useRegion, workRegionOf } from '@/entities/district';
import { useSession } from '@/entities/session';
import { MediaGrid, useMediaUploads } from '@/features/media-upload';
import { api, queryKeys, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { space, useColors } from '@/shared/theme';
import { BottomBar, Button, ChipGroup, Section, SelectField, SelectSheet, Text, TextField, toast, useSheet, type TextFieldProps } from '@/shared/ui';
import { ABOUT_MAX, NAME_MAX, profileSchema, toProfileForm, toProfileInput, WORKS_MAX, type ProfileForm, type ProfileValues } from './schema';
import { SkillsInput } from './skills-input';

type TextKey = { [K in keyof ProfileForm]: ProfileForm[K] extends string ? K : never }[keyof ProfileForm];

const maskTime = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits;
};

type FieldProps = Omit<TextFieldProps, 'value' | 'onChangeText'> & { control: Control<ProfileForm>; name: TextKey; mask?: (value: string) => string; errorText: (code?: string) => string | undefined };

function Field({ control, name, mask, errorText, ...props }: FieldProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField {...props} value={field.value} onChangeText={(text) => field.onChange(mask ? mask(text) : text)} onBlur={field.onBlur} error={errorText(fieldState.error?.message)} />
      )}
    />
  );
}

function Row({ children }: { children: ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

type ProfileEditorProps = { profile: MyMasterProfile | null; header: ReactNode; bottomInset: number };

export function ProfileEditor({ profile, header, bottomInset }: ProfileEditorProps) {
  const t = useTranslations();
  const colors = useColors();
  const queryClient = useQueryClient();
  const errorMessage = useErrorMessage();
  const viewer = useSession((state) => state.user);
  const updateUser = useSession((state) => state.updateUser);
  const categorySheet = useSheet();
  const unitSheet = useSheet();
  const categories = useCategoryOptions({ withAll: false });
  const region = useRegion();
  const districts = useDistrictOptions({ withAll: false, region: workRegionOf(profile?.districts, region) });
  const uploads = useMediaUploads(profile?.media ?? []);
  const [savedMedia, setSavedMedia] = useState(() => uploads.mediaIds.join());

  const form = useForm<ProfileForm, unknown, ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: toProfileForm(profile, viewer?.name ?? ''),
    mode: 'onTouched',
  });
  const { control, handleSubmit, formState, reset } = form;
  const mediaChanged = uploads.mediaIds.join() !== savedMedia || uploads.items.length !== uploads.mediaIds.length;
  const dirty = formState.isDirty || mediaChanged;

  const save = useMutation({
    mutationFn: (values: ProfileValues) => api().profile.save(toProfileInput(values, uploads.mediaIds)),
    onSuccess: (saved) => {
      haptics.success();
      queryClient.setQueryData(queryKeys.profile, saved);
      void queryClient.invalidateQueries({ queryKey: queryKeys.masters.all });
      if (viewer) updateUser({ ...viewer, name: saved.name });
      reset(toProfileForm(saved, saved.name));
      setSavedMedia(saved.media.map((media) => media.id).join());
      toast(t('profile.saved'));
    },
    onError: (error) => toast(errorMessage(error)),
  });

  const errorText = (code?: string) => {
    if (!code) return undefined;
    if (code === 'name') return t('profile.errorName');
    if (code === 'price') return t('profile.errorPrice');
    if (code === 'districts') return t('profile.errorDistricts');
    if (code === 'hours') return t('profile.errorHours');
    return t('errors.VALIDATION');
  };

  const submit = handleSubmit(
    (values) => {
      if (uploads.uploading > 0) return toast(t('app.postJob.uploadPending'));
      if (uploads.failed > 0) return toast(t('app.postJob.uploadFailed'));
      save.mutate(values);
    },
    () => {
      haptics.error();
      toast(t('errors.VALIDATION'));
    },
  );

  const options = <T extends string>(values: readonly T[], label: (value: T) => string) => values.map((value) => ({ value, label: label(value) }));

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.root}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset + (dirty ? 96 : 24) }]}
      >
        {header}
        <Section title={t('profile.basics')}>
          <Field control={control} name="name" label={t('profile.fullName')} maxLength={NAME_MAX} textContentType="name" autoComplete="name" errorText={errorText} />
          <Controller
            control={control}
            name="category"
            render={({ field, fieldState }) => (
              <>
                <SelectField
                  label={t('profile.category')}
                  value={field.value ? t(`categories.${field.value}`) : null}
                  placeholder={t('app.postJob.pickCategory')}
                  icon={field.value ? <CategoryIcon category={field.value} color={colors.accentText} /> : undefined}
                  error={fieldState.error ? t('app.postJob.pickCategory') : undefined}
                  onPress={() => categorySheet.current?.open()}
                />
                <SelectSheet<CategoryValue>
                  ref={categorySheet}
                  title={t('profile.category')}
                  options={categories}
                  value={field.value}
                  searchable
                  onSelect={(value) => value !== 'all' && field.onChange(value)}
                />
              </>
            )}
          />
          <Field control={control} name="experience" label={t('profile.experience')} keyboardType="number-pad" maxLength={2} errorText={errorText} />
          <Field control={control} name="about" label={t('profile.about')} optionalLabel={t('ui.optional')} multiline maxLength={ABOUT_MAX} errorText={errorText} />
        </Section>

        <Section title={t('profile.pricing')}>
          <Row>
            <View style={styles.cell}>
              <Field control={control} name="priceFrom" label={t('profile.priceFrom')} keyboardType="number-pad" maxLength={9} errorText={errorText} />
            </View>
            <View style={styles.cell}>
              <Controller
                control={control}
                name="priceUnit"
                render={({ field }) => (
                  <>
                    <SelectField label={t('profile.priceUnit')} value={t(`units.${field.value}`)} placeholder="" onPress={() => unitSheet.current?.open()} />
                    <SelectSheet ref={unitSheet} title={t('profile.priceUnit')} options={options(PRICE_UNITS, (unit) => t(`units.${unit}`))} value={field.value} onSelect={field.onChange} />
                  </>
                )}
              />
            </View>
          </Row>
          <Field
            control={control}
            name="telegram"
            label={t('profile.telegram')}
            optionalLabel={t('ui.optional')}
            placeholder={t('profile.telegramPlaceholder')}
            autoCapitalize="none"
            autoCorrect={false}
            errorText={errorText}
          />
        </Section>

        <Section title={t('profile.districts')}>
          <Text variant="footnote" tone="fg3">
            {t('profile.districtsHint')}
          </Text>
          <Controller
            control={control}
            name="districts"
            render={({ field, fieldState }) => <ChipGroup options={districts} value={field.value} onChange={field.onChange} error={errorText(fieldState.error?.message)} />}
          />
        </Section>

        <Section title={t('profile.works')} aside={`${uploads.items.length} / ${WORKS_MAX}`}>
          <MediaGrid uploads={uploads} max={WORKS_MAX} videos />
        </Section>

        <Section title={t('profile.details')} aside={t('profile.detailsAside')}>
          <Controller control={control} name="skills" render={({ field }) => <SkillsInput value={field.value} onChange={field.onChange} />} />
          <Controller
            control={control}
            name="workDays"
            render={({ field }) => <ChipGroup label={t('profile.workDays')} options={options(WEEKDAYS, (day) => t(`weekdays.${day}`))} value={field.value} onChange={field.onChange} />}
          />
          <Row>
            <View style={styles.cell}>
              <Field control={control} name="workFrom" label={t('profile.workFrom')} placeholder="09:00" keyboardType="number-pad" mask={maskTime} maxLength={5} errorText={errorText} />
            </View>
            <View style={styles.cell}>
              <Field control={control} name="workTo" label={t('profile.workTo')} placeholder="18:00" keyboardType="number-pad" mask={maskTime} maxLength={5} errorText={errorText} />
            </View>
          </Row>
          <Field control={control} name="visitFee" label={t('profile.visitFee')} hint={t('profile.visitFeeHint')} keyboardType="number-pad" maxLength={8} errorText={errorText} />
          <Row>
            <View style={styles.cell}>
              <Field control={control} name="warrantyMonths" label={`${t('profile.warranty')}, ${t('profile.warrantyUnit')}`} keyboardType="number-pad" maxLength={3} errorText={errorText} />
            </View>
            <View style={styles.cell}>
              <Field control={control} name="teamSize" label={t('profile.teamSize')} keyboardType="number-pad" maxLength={3} errorText={errorText} />
            </View>
          </Row>
          <Controller
            control={control}
            name="payments"
            render={({ field }) => <ChipGroup label={t('profile.payments')} options={options(PAYMENT_METHODS, (method) => t(`payments.${method}`))} value={field.value} onChange={field.onChange} />}
          />
          <Controller
            control={control}
            name="terms"
            render={({ field }) => <ChipGroup label={t('profile.workTerms')} options={options(WORK_TERMS, (term) => t(`workTerms.${term}`))} value={field.value} onChange={field.onChange} />}
          />
          <Controller
            control={control}
            name="languages"
            render={({ field }) => <ChipGroup label={t('profile.languages')} options={options(SPOKEN_LANGUAGES, (language) => t(`spokenLanguages.${language}`))} value={field.value} onChange={field.onChange} />}
          />
        </Section>
      </ScrollView>
      {dirty && (
        <BottomBar>
          <Text variant="footnote" tone="fg2" style={styles.unsaved}>
            {t('app.masterProfile.unsaved')}
          </Text>
          <Button label={t('common.save')} loading={save.isPending} onPress={() => void submit()} />
        </BottomBar>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: space[4], gap: space[7] },
  row: { flexDirection: 'row', gap: space[3] },
  cell: { flex: 1 },
  unsaved: { flex: 1 },
});
