// Small custom inputs for the Studio: a character counter, and a slider for numbers.
import { Box, Flex, Stack, Text } from '@sanity/ui';
import { set, unset, type NumberInputProps, type StringInputProps } from 'sanity';

/** The default text input with "12 / 90" under it, as in the editor mockups. */
export function withCounter(max: number) {
  return function CounterInput(props: StringInputProps) {
    const len = (props.value ?? '').length;
    return (
      <Stack space={2}>
        {props.renderDefault(props)}
        <Flex justify="flex-end">
          <Text size={1} muted style={{ color: len > max ? '#B42318' : undefined }}>
            {len} / {max}
          </Text>
        </Flex>
      </Stack>
    );
  };
}

/** A slider with the current value, plus labels for each end. */
export function slider(opts: { min: number; max: number; step?: number; left?: string; right?: string; unit?: string }) {
  const { min, max, step = 1, left, right, unit = '' } = opts;
  return function SliderInput(props: NumberInputProps) {
    const { value, onChange, elementProps } = props;
    const v = typeof value === 'number' ? value : (min + max) / 2;
    return (
      <Stack space={2}>
        <Flex align="center" gap={3}>
          <Box flex={1}>
            <input
              {...elementProps}
              type="range"
              min={min}
              max={max}
              step={step}
              value={v}
              onChange={(e) => {
                const n = Number(e.currentTarget.value);
                onChange(Number.isFinite(n) ? set(n) : unset());
              }}
              style={{ width: '100%', accentColor: '#1F5EFF' }}
            />
          </Box>
          <Text size={1} style={{ fontVariantNumeric: 'tabular-nums', minWidth: 44, textAlign: 'right' }}>
            {typeof value === 'number' ? `${value}${unit}` : '–'}
          </Text>
        </Flex>
        {(left || right) && (
          <Flex justify="space-between">
            <Text size={0} muted>
              {left}
            </Text>
            <Text size={0} muted>
              {right}
            </Text>
          </Flex>
        )}
      </Stack>
    );
  };
}
