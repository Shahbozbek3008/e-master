import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import { messages, renderWithApp } from '@/test/render';
import { useAuthFlow } from './flow-store';
import { PhoneStep } from './phone-step';

const { sendCode, phoneLabel } = messages.auth;

const sendButton = () => screen.getByRole('button', { name: sendCode });

beforeEach(() => {
  jest.mocked(router.push).mockClear();
  useAuthFlow.setState({ phone: '', code: '', googleTicket: null, googleEmail: null });
});

describe('PhoneStep', () => {
  it('keeps "send code" disabled until the number is complete', async () => {
    await renderWithApp(<PhoneStep />);
    const input = screen.getByLabelText(phoneLabel);

    await fireEvent.changeText(input, '90123');
    expect(sendButton()).toBeDisabled();

    await fireEvent.changeText(input, '901234567');
    expect(sendButton()).toBeEnabled();
  });

  it('formats the number as the user types', async () => {
    await renderWithApp(<PhoneStep />);
    await fireEvent.changeText(screen.getByLabelText(phoneLabel), '901234567');
    expect(screen.getByDisplayValue('90 123 45 67')).toBeOnTheScreen();
  });

  it('requests a code and moves to the code step', async () => {
    await renderWithApp(<PhoneStep />);
    await fireEvent.changeText(screen.getByLabelText(phoneLabel), '901234567');
    await fireEvent.press(sendButton());

    await waitFor(() => expect(router.push).toHaveBeenCalledWith('/auth/code'));
    expect(useAuthFlow.getState()).toMatchObject({ phone: '901234567' });
    expect(useAuthFlow.getState().resendIn).toBeGreaterThan(0);
  });
});
