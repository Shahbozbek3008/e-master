import { JOB_LIFETIME_DAYS, type MyJob } from '@e-master/api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { CalendarPlus, CircleCheck, CircleX, Eye, Pencil, Trash2 } from 'lucide-react-native';
import { useCallback } from 'react';
import { useTranslations } from 'use-intl';
import { api, queryKeys, useErrorMessage } from '@/shared/api';
import { confirm } from '@/shared/lib/confirm';
import { haptics } from '@/shared/lib/haptics';
import { toast, useActionSheet, type ActionOption } from '@/shared/ui';
import { icon } from '@/shared/theme';

type JobCommand = { kind: 'close'; reason: 'FOUND' | 'NOT_NEEDED' } | { kind: 'extend' } | { kind: 'remove' };

const EDITABLE = new Set<MyJob['status']>(['PENDING', 'ACTIVE', 'REJECTED']);
const EXTENDABLE = new Set<MyJob['status']>(['ACTIVE', 'EXPIRED', 'CLOSED']);

export function useJobActions() {
  const t = useTranslations();
  const queryClient = useQueryClient();
  const showActions = useActionSheet();
  const errorMessage = useErrorMessage();

  const run = useMutation({
    mutationFn: async ({ id, command }: { id: string; command: JobCommand }): Promise<unknown> => {
      const jobs = api().jobs;
      if (command.kind === 'close') return jobs.close(id, command.reason);
      if (command.kind === 'extend') return jobs.extend(id);
      return jobs.remove(id);
    },
    onSuccess: (_, { command }) => {
      haptics.success();
      toast(command.kind === 'close' ? t('profile.closed') : command.kind === 'extend' ? t('profile.extended') : t('profile.removed'));
      void queryClient.invalidateQueries({ queryKey: queryKeys.jobs.all });
    },
    onError: (error) => toast(errorMessage(error)),
  });

  const remove = useCallback(
    async (id: string) => {
      const ok = await confirm({
        title: t('profile.removeConfirmTitle'),
        message: t('profile.removeConfirmText'),
        confirmLabel: t('profile.remove'),
        cancelLabel: t('common.cancel'),
        destructive: true,
      });
      if (ok) run.mutate({ id, command: { kind: 'remove' } });
    },
    [run, t],
  );

  const open = useCallback(
    (job: MyJob) => {
      const exec = (command: JobCommand) => () => run.mutate({ id: job.id, command });
      const options: ActionOption[] = [
        ...(job.status === 'ACTIVE' ? [{ label: t('profile.view'), icon: (color: string) => <Eye size={icon.size.xl} color={color} />, onPress: () => router.push(`/jobs/${job.id}`) }] : []),
        ...(EDITABLE.has(job.status) ? [{ label: t('job.edit'), icon: (color: string) => <Pencil size={icon.size.xl} color={color} />, onPress: () => router.push(`/job/${job.id}/edit`) }] : []),
        ...(job.status === 'ACTIVE'
          ? [
              { label: t('profile.closeFound'), icon: (color: string) => <CircleCheck size={icon.size.xl} color={color} />, onPress: exec({ kind: 'close', reason: 'FOUND' }) },
              { label: t('profile.closeNotNeeded'), icon: (color: string) => <CircleX size={icon.size.xl} color={color} />, onPress: exec({ kind: 'close', reason: 'NOT_NEEDED' }) },
            ]
          : []),
        ...(EXTENDABLE.has(job.status) && job.status !== 'ACTIVE'
          ? [{ label: t('app.myJobs.reopen', { days: JOB_LIFETIME_DAYS }), icon: (color: string) => <CalendarPlus size={icon.size.xl} color={color} />, onPress: exec({ kind: 'extend' }) }]
          : []),
        { label: t('profile.remove'), destructive: true, icon: (color: string) => <Trash2 size={icon.size.xl} color={color} />, onPress: () => void remove(job.id) },
      ];
      showActions({ title: job.title, options });
    },
    [remove, run, showActions, t],
  );

  return { open, pending: run.isPending };
}
