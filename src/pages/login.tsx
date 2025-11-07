import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Lock, LogIn } from 'lucide-react';

const Login = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    role: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // In real app, call backend login API
    toast({
      title: t('Login Successful', 'লগইন সফল হয়েছে'),
      description: t(
        'Welcome back! Redirecting to your dashboard...',
        'পুনরায় স্বাগতম! আপনাকে ড্যাশবোর্ডে নিয়ে যাওয়া হচ্ছে...'
      ),
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-12 flex items-center justify-center">
        <Card className="p-8 max-w-md w-full space-y-6 shadow-lg border-primary/20">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="h-16 w-16 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-2">
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold">
              {t('Login to Your Account', 'আপনার একাউন্টে লগইন করুন')}
            </h1>
            <p className="text-muted-foreground text-sm">
              {t(
                'Access your dashboard using your credentials.',
                'আপনার তথ্য ব্যবহার করে ড্যাশবোর্ডে প্রবেশ করুন।'
              )}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Dropdown */}
            <div className="space-y-2">
              <Label htmlFor="role">{t('Select Role', 'পদবী নির্বাচন করুন')}</Label>
              <select
                id="role"
                className="w-full border border-input bg-background rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                required
              >
                <option value="">{t('Choose your role', 'আপনার পদবী নির্বাচন করুন')}</option>
                <option value="ministry">
                  {t('Ministry Officer', 'মন্ত্রণালয়ের কর্মকর্তা')}
                </option>
                <option value="district">
                  {t('District Engineer / Officer', 'জেলা প্রকৌশলী / কর্মকর্তা')}
                </option>
                <option value="upazila">
                  {t('Upazila Engineer / Officer', 'উপজেলা প্রকৌশলী / কর্মকর্তা')}
                </option>
                <option value="union">
                  {t('Union Chairman', 'ইউনিয়ন চেয়ারম্যান')}
                </option>
              </select>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">{t('Email Address', 'ইমেইল ঠিকানা')}</Label>
              <Input
                id="email"
                type="email"
                placeholder={t('Enter your email', 'আপনার ইমেইল লিখুন')}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">{t('Password', 'পাসওয়ার্ড')}</Label>
              <Input
                id="password"
                type="password"
                placeholder={t('Enter your password', 'আপনার পাসওয়ার্ড লিখুন')}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              <LogIn className="mr-2 h-5 w-5" />
              {t('Login', 'লগইন')}
            </Button>
          </form>

          {/* Bottom Links */}
          <div className="text-center text-sm text-muted-foreground">
            <p>
              {t("Don't have an account?", 'একাউন্ট নেই?')}{' '}
              <a href="/register" className="text-primary hover:underline">
                {t('Register here', 'এখানে নিবন্ধন করুন')}
              </a>
            </p>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default Login;
