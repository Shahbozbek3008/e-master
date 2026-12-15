import { formatPhone } from '@e-master/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { useTranslations } from 'use-intl';
import { useSession } from '@/entities/session';
import { api, queryKeys, useErrorMessage } from '@/shared/api';
import { haptics } from '@/shared/lib/haptics';
import { space, useColors } from '@/shared/theme';
import { Button, Section, TextField, toast } from '@/shared/ui';
import { NAME_MAX, renameSchema, type RenameValues } from './schema';

export function RenameForm() {
  const t = useTranslations();
  const colors = useColors();
  const queryClient = useQueryClient();
  const errorMessage = useErrorMessage();
  const user = useSession((state) => state.user);
  const updateUser = useSession((state) => state.updateUser);
  const { control, handleSubmit, formState } = useForm<RenameValues>({
    resolver: zodResolver(renameSchema),
    defaultValues: { name: user?.name ?? '' },
    mode: 'onTouched',
  });

  const save = useMutation({
    mutationFn: (name: string) => api().profile.rename(name),
    onSuccess: (next) => {
      haptics.success();
      updateUser(next);
      void queryClient.invalidateQueries({ queryKey: queryKeys.profile });
      toast(t('profile.renamed'));
      router.back();
    },
    onError: (error) => toast(errorMessage(error)),
  });

  const submit = handleSubmit(
    ({ name }) => save.mutate(name),
    () => haptics.error(),
  );

  if (!user) return null;

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.root, { backgroundColor: colors.bg }]}>
      <ScrollView contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <Section title={t('app.editProfile.personal')}>
          <Controller
            control={control}
            name="name"
            render={({ field, fieldState }) => (
              <TextField
                label={t('profile.nameLabel')}
                placeholder={t('app.editProfile.namePlaceholder')}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                maxLength={NAME_MAX}
                textContentType="name"
                autoComplete="name"
                autoCapitalize="words"
                returnKeyType="done"
                onSubmitEditing={() => void submit()}
                error={fieldState.error ? t('profile.errorName') : undefined}
              />
            )}
          />
          <TextField label={t('profile.phoneLabel')} value={formatPhone(user.phone)} editable={false} hint={t('app.editProfile.phoneHint')} />
          {user.email && <TextField label={t('app.editProfile.google')} value={user.email} editable={false} />}
        </Section>
        <Button label={t('common.save')} block loading={save.isPending} disabled={!formState.isDirty} onPress={() => void submit()} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: space[4], gap: space[6] },
});
