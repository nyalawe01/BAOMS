import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Shield, ArrowLeft, Mail, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/features/auth/useAuth';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';

export const PasswordResetPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { requestPasswordReset, updatePassword, isLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isRecoveryMode, setIsRecoveryMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const hash = window.location.hash || '';
    const search = window.location.search || '';
    return hash.includes('type=recovery') || search.includes('type=recovery');
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsRecoveryMode(true);
      }
    });
    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim()) {
      setErrorMessage(t('auth.enterEmail', 'Please enter your email address.'));
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await requestPasswordReset(email);
      if (result.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(result.error || 'Failed to send password recovery request.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (newPassword.length < 8) {
      setErrorMessage(t('auth.passwordMinLength', 'Password must be at least 8 characters long.'));
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage(t('auth.passwordsDoNotMatch', 'The passwords entered do not match.'));
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await updatePassword(newPassword);
      if (result.success) {
        setPasswordUpdated(true);
        setTimeout(() => navigate('/login', { replace: true }), 2500);
      } else {
        setErrorMessage(result.error || 'Failed to update password. Please request a new recovery link.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-surface-bg px-4 py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#D68904] text-white shadow-card">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-charcoal">
            {t('app.shortName', 'BAOMS')}
          </h1>
        </div>

        <Card className="shadow-modal border-surface-border">
          <CardHeader>
            <CardTitle>
              {isRecoveryMode
                ? t('auth.setNewPasswordTitle', 'Set New Password')
                : t('auth.resetTitle', 'Password Recovery')}
            </CardTitle>
            <CardDescription>
              {isRecoveryMode
                ? t(
                    'auth.setNewPasswordSubtitle',
                    'Enter and confirm a strong new password for your BAOMS staff account.'
                  )
                : t(
                    'auth.resetSubtitle',
                    'Enter your registered staff email address to receive secure recovery instructions.'
                  )}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {passwordUpdated ? (
              <div className="rounded-lg border border-status-success-border bg-status-success-bg p-4 space-y-2 text-status-success-text">
                <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>{t('auth.passwordUpdatedTitle', 'Password Updated Successfully')}</span>
                </div>
                <p className="text-xs leading-relaxed opacity-95">
                  {t(
                    'auth.passwordUpdatedDesc',
                    'Your password has been changed. Redirecting you to the Sign In portal...'
                  )}
                </p>
              </div>
            ) : isRecoveryMode ? (
              <form onSubmit={handleUpdatePassword} className="space-y-4">
                {errorMessage && (
                  <div
                    className="flex items-start gap-2.5 rounded-md border border-status-danger-border bg-status-danger-bg p-3 text-xs text-status-danger-text"
                    role="alert"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <Input
                  id="new-password"
                  type="password"
                  label={t('auth.newPassword', 'New Password')}
                  placeholder="Minimum 8 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />

                <Input
                  id="confirm-new-password"
                  type="password"
                  label={t('auth.confirmNewPassword', 'Confirm New Password')}
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <Button
                  type="submit"
                  className="w-full bg-[#D68904] hover:bg-[#b86e03] text-white"
                  isLoading={isSubmitting || isLoading}
                >
                  <Lock className="h-4 w-4 mr-1.5" />
                  <span>{t('auth.updatePasswordButton', 'Update Password')}</span>
                </Button>
              </form>
            ) : isSubmitted ? (
              <div className="rounded-lg border border-status-success-border bg-status-success-bg p-4 space-y-2 text-status-success-text">
                <div className="flex items-center gap-2 font-semibold text-xs sm:text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>{t('auth.instructionsSentTitle', 'Recovery Instructions Dispatched')}</span>
                </div>
                <p className="text-xs leading-relaxed opacity-95">
                  {t(
                    'auth.instructionsSentDesc',
                    'If the email address is associated with an active BAO staff profile, recovery instructions have been sent.'
                  )}
                </p>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                {errorMessage && (
                  <div
                    className="flex items-start gap-2.5 rounded-md border border-status-danger-border bg-status-danger-bg p-3 text-xs text-status-danger-text"
                    role="alert"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <Input
                  id="reset-email"
                  type="email"
                  label={t('auth.email', 'Email Address')}
                  placeholder="name@babawatoto.or.tz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <Button
                  type="submit"
                  className="w-full bg-[#D68904] hover:bg-[#b86e03] text-white"
                  isLoading={isSubmitting || isLoading}
                >
                  <Mail className="h-4 w-4 mr-1.5" />
                  <span>{t('auth.sendRecoveryButton', 'Send Recovery Link')}</span>
                </Button>
              </form>
            )}
          </CardContent>

          <CardFooter className="border-t border-surface-border/60 justify-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D68904] hover:text-[#b86e03] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t('auth.backToSignIn', 'Return to Sign In')}</span>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
