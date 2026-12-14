import { Alert } from 'react-native';

type ConfirmOptions = { title: string; message?: string; confirmLabel: string; cancelLabel: string; destructive?: boolean };

export function confirm({ title, message, confirmLabel, cancelLabel, destructive }: ConfirmOptions) {
  return new Promise<boolean>((resolve) => {
    Alert.alert(
      title,
      message,
      [
        { text: cancelLabel, style: 'cancel', onPress: () => resolve(false) },
        { text: confirmLabel, style: destructive ? 'destructive' : 'default', onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) },
    );
  });
}
