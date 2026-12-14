import { MASTER_SKILL_LENGTH_MAX, MASTER_SKILLS_MAX } from '@e-master/api';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslations } from 'use-intl';
import { space } from '@/shared/theme';
import { Chip, Text, TextField } from '@/shared/ui';

type SkillsInputProps = { value: string[]; onChange: (value: string[]) => void };

export function SkillsInput({ value, onChange }: SkillsInputProps) {
  const t = useTranslations('profile');
  const [draft, setDraft] = useState('');
  const full = value.length >= MASTER_SKILLS_MAX;

  const add = () => {
    const skill = draft.trim();
    setDraft('');
    if (!skill || full || value.some((item) => item.toLowerCase() === skill.toLowerCase())) return;
    onChange([...value, skill]);
  };

  return (
    <View style={styles.wrap}>
      <TextField
        label={t('skills')}
        hint={t('skillsHint', { max: MASTER_SKILLS_MAX })}
        placeholder={t('skillsPlaceholder')}
        value={draft}
        onChangeText={setDraft}
        onSubmitEditing={add}
        submitBehavior="submit"
        returnKeyType="done"
        maxLength={MASTER_SKILL_LENGTH_MAX}
        editable={!full}
      />
      {value.length > 0 && (
        <View style={styles.row}>
          {value.map((skill) => (
            <Chip key={skill} label={skill} removeLabel={t('removeSkill', { skill })} onPress={() => onChange(value.filter((item) => item !== skill))} />
          ))}
        </View>
      )}
      {full && (
        <Text variant="caption" tone="fg3">
          {MASTER_SKILLS_MAX} / {MASTER_SKILLS_MAX}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space[2.5] },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
});
