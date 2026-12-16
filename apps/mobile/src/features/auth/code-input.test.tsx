import { fireEvent, render, screen } from '@testing-library/react-native';
import { CodeInput } from './code-input';

const LABEL = 'SMS code';

async function setup(value = '') {
  const onChange = jest.fn();
  await render(<CodeInput length={6} value={value} onChange={onChange} label={LABEL} />);
  return { onChange, input: screen.getByLabelText(LABEL) };
}

describe('CodeInput', () => {
  it('keeps only digits from pasted or autofilled text', async () => {
    const { onChange, input } = await setup();
    await fireEvent.changeText(input, ' 12-34 5a6 ');
    expect(onChange).toHaveBeenLastCalledWith('123456');
  });

  it('never passes on more digits than the code length', async () => {
    const { onChange, input } = await setup();
    await fireEvent.changeText(input, '12345678');
    expect(onChange).toHaveBeenLastCalledWith('123456');
  });

  it('shows each entered digit in its own cell', async () => {
    await setup('482');
    expect(screen.getByText('4')).toBeOnTheScreen();
    expect(screen.getByText('8')).toBeOnTheScreen();
    expect(screen.getByText('2')).toBeOnTheScreen();
  });
});

it('keeps the hidden input’s own text invisible so digits only appear in the cells', async () => {
  const { input } = await setup('123456');
  expect(input).toHaveStyle({ color: 'transparent', fontSize: 1 });
});
