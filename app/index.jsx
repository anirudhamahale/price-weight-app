import { useCallback, useState } from 'react';
import {
  Keyboard,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  KeyboardAwareScrollView,
  KeyboardToolbar,
} from 'react-native-keyboard-controller';

// ── Configurable constants ──────────────────────────────────────────────
const CURRENCY_SYMBOL = '₹'; // Change to '$', '€', etc.
const WEIGHT_UNIT = 'kg'; // Change to 'g', 'lb', 'oz', etc.

const ACCENT = '#2563EB';

// Returns a number when the field holds a valid, non-zero value, else null.
function parseField(value) {
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num;
}

export default function PriceWeightCalculator() {
  const [knownPrice, setKnownPrice] = useState('');
  const [knownWeight, setKnownWeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  // Validation hints only appear after the user attempts a calculation.
  const [showErrors, setShowErrors] = useState(false);

  // ── Derived values (computed during render — no useEffect) ─────────────
  const price = parseField(knownPrice);
  const weight = parseField(knownWeight);
  const target = parseField(targetWeight);

  const isValid = price !== null && weight !== null && target !== null;
  const resultPrice = isValid ? (price / weight) * target : null;

  const fieldError = (raw, parsed) =>
    showErrors && parsed === null
      ? raw.trim() === ''
        ? 'Required'
        : 'Enter a number greater than 0'
      : null;

  const priceError = fieldError(knownPrice, price);
  const weightError = fieldError(knownWeight, weight);
  const targetError = fieldError(targetWeight, target);

  // ── Handlers ───────────────────────────────────────────────────────────
  const handleCalculate = useCallback(() => {
    Keyboard.dismiss();
    setShowErrors(true);
  }, []);

  const handleReset = useCallback(() => {
    setKnownPrice('');
    setKnownWeight('');
    setTargetWeight('');
    setShowErrors(false);
    Keyboard.dismiss();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        bottomOffset={24}
      >
          <View style={styles.card}>
            <Text style={styles.title}>Price Calculator</Text>
            <Text style={styles.subtitle}>
              If {WEIGHT_UNIT} costs {CURRENCY_SYMBOL}, what does your target
              weight cost?
            </Text>

            <Field
              label={`Price (P)`}
              suffix={CURRENCY_SYMBOL}
              value={knownPrice}
              onChangeText={setKnownPrice}
              error={priceError}
              placeholder="e.g. 250"
            />
            <Field
              label={`Weight (X)`}
              suffix={WEIGHT_UNIT}
              value={knownWeight}
              onChangeText={setKnownWeight}
              error={weightError}
              placeholder="e.g. 5"
            />
            <Field
              label={`Target Weight (M)`}
              suffix={WEIGHT_UNIT}
              value={targetWeight}
              onChangeText={setTargetWeight}
              error={targetError}
              placeholder="e.g. 2"
            />

            <View style={styles.buttonRow}>
              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  styles.calculateButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleCalculate}
              >
                <Text style={styles.calculateButtonText}>Calculate</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  styles.resetButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleReset}
              >
                <Text style={styles.resetButtonText}>Clear / Reset</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Calculated Price (Y)</Text>
            <Text style={styles.resultValue}>
              {resultPrice !== null
                ? `${CURRENCY_SYMBOL}${resultPrice.toFixed(2)}`
                : '—'}
            </Text>
            {resultPrice !== null && (
              <Text style={styles.resultHint}>
                for {targetWeight} {WEIGHT_UNIT}
              </Text>
            )}
          </View>
      </KeyboardAwareScrollView>
      <KeyboardToolbar />
    </SafeAreaView>
  );
}

// Single labelled numeric input with an inline error hint.
function Field({ label, suffix, value, onChangeText, error, placeholder }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputWrap, error && styles.inputWrapError]}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          keyboardType="decimal-pad"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          returnKeyType="done"
        />
        <Text style={styles.suffix}>{suffix}</Text>
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
    marginBottom: 20,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },
  inputWrapError: {
    borderColor: '#DC2626',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 18,
    color: '#111827',
  },
  suffix: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 8,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  calculateButton: {
    backgroundColor: ACCENT,
  },
  calculateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  resetButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  resetButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: ACCENT,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  resultLabel: {
    color: '#DBEAFE',
    fontSize: 14,
    fontWeight: '600',
  },
  resultValue: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '800',
    marginTop: 6,
  },
  resultHint: {
    color: '#DBEAFE',
    fontSize: 13,
    marginTop: 4,
  },
});
