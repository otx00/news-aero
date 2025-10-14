import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import { Button, Input } from '../components';
import { useAuth } from '../contexts/AuthContext';

interface SignUpScreenProps {
  onSuccess: () => void;
  onLogin: () => void;
}

const COUNTRIES = [
  'Côte d\'Ivoire', 'Sénégal', 'Nigeria', 'Ghana', 'Cameroun', 
  'Kenya', 'Afrique du Sud', 'Maroc', 'Algérie', 'Tunisie',
  'Égypte', 'Éthiopie', 'Tanzanie', 'Ouganda', 'Rwanda',
];

export const SignUpScreen: React.FC<SignUpScreenProps> = ({ onSuccess, onLogin }) => {
  const { t } = useTranslation();
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    country: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName) {
      newErrors.firstName = t('auth.errors.firstNameRequired');
    }

    if (!formData.lastName) {
      newErrors.lastName = t('auth.errors.lastNameRequired');
    }

    if (!formData.country) {
      newErrors.country = t('auth.errors.countryRequired');
    }

    if (!formData.email) {
      newErrors.email = t('auth.errors.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t('auth.errors.invalidEmail');
    }

    if (!formData.password) {
      newErrors.password = t('auth.errors.passwordRequired');
    } else if (formData.password.length < 8) {
      newErrors.password = t('auth.errors.passwordTooShort');
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t('auth.errors.passwordsDontMatch');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        country: formData.country,
        email: formData.email,
        phone: formData.phone,
      });
      onSuccess();
    } catch (error) {
      console.error('Signup error:', error);
      setErrors({ email: 'Une erreur est survenue' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.logo}>✈️</Text>
          <Text style={styles.title}>NEWS AERO</Text>
          <Text style={styles.subtitle}>{t('auth.createAccount')}</Text>
        </View>

        <View style={styles.form}>
          <Input
            label={t('auth.firstName')}
            value={formData.firstName}
            onChangeText={(text) => setFormData({ ...formData, firstName: text })}
            placeholder="Jean"
            error={errors.firstName}
          />

          <Input
            label={t('auth.lastName')}
            value={formData.lastName}
            onChangeText={(text) => setFormData({ ...formData, lastName: text })}
            placeholder="Kouassi"
            error={errors.lastName}
          />

          <TouchableOpacity
            style={styles.countrySelector}
            onPress={() => setShowCountryPicker(!showCountryPicker)}
          >
            <Text style={styles.countryLabel}>{t('auth.country')}</Text>
            <View style={styles.countryValue}>
              <Text style={formData.country ? styles.countryText : styles.countryPlaceholder}>
                {formData.country || 'Sélectionnez votre pays'}
              </Text>
            </View>
          </TouchableOpacity>
          {errors.country && <Text style={styles.errorText}>{errors.country}</Text>}

          {showCountryPicker && (
            <View style={styles.countryList}>
              <ScrollView style={styles.countryScroll}>
                {COUNTRIES.map((country) => (
                  <TouchableOpacity
                    key={country}
                    style={styles.countryItem}
                    onPress={() => {
                      setFormData({ ...formData, country });
                      setShowCountryPicker(false);
                    }}
                  >
                    <Text style={styles.countryItemText}>{country}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          <Input
            label={t('auth.email')}
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            placeholder="exemple@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <Input
            label={t('auth.phone')}
            value={formData.phone}
            onChangeText={(text) => setFormData({ ...formData, phone: text })}
            placeholder="+225 07 00 00 00"
            keyboardType="phone-pad"
          />

          <Input
            label={t('auth.password')}
            value={formData.password}
            onChangeText={(text) => setFormData({ ...formData, password: text })}
            placeholder="••••••••"
            secureTextEntry
            error={errors.password}
          />

          <Input
            label={t('auth.confirmPassword')}
            value={formData.confirmPassword}
            onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
            placeholder="••••••••"
            secureTextEntry
            error={errors.confirmPassword}
          />

          <Button
            title={t('auth.createAccount')}
            onPress={handleSignUp}
            loading={loading}
            fullWidth
            style={styles.signUpButton}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>{t('auth.alreadyHaveAccount')}</Text>
          <TouchableOpacity onPress={onLogin}>
            <Text style={styles.loginLink}>{t('auth.login')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[12],
    paddingBottom: theme.spacing[8],
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing[8],
  },
  logo: {
    fontSize: 48,
    marginBottom: theme.spacing[3],
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing[2],
  },
  subtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
  },
  form: {
    marginBottom: theme.spacing[6],
  },
  countrySelector: {
    marginBottom: theme.spacing[4],
  },
  countryLabel: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  countryValue: {
    height: theme.components.input.height,
    borderWidth: theme.components.input.borderWidth,
    borderColor: theme.colors.border.medium,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing[4],
    justifyContent: 'center',
    backgroundColor: theme.colors.background.primary,
  },
  countryText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
  },
  countryPlaceholder: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.tertiary,
  },
  countryList: {
    maxHeight: 200,
    borderWidth: 1,
    borderColor: theme.colors.border.medium,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing[4],
    backgroundColor: theme.colors.background.primary,
  },
  countryScroll: {
    flex: 1,
  },
  countryItem: {
    padding: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  countryItemText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
  },
  errorText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.error,
    marginTop: -theme.spacing[3],
    marginBottom: theme.spacing[4],
  },
  signUpButton: {
    marginTop: theme.spacing[2],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
  },
  footerText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    marginRight: theme.spacing[2],
  },
  loginLink: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.fontWeight.semibold,
  },
});

