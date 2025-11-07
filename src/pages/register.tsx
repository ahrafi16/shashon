import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, CheckCircle } from 'lucide-react';

const Register = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    role: '',
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: t('Password Mismatch', 'পাসওয়ার্ড মেলেনি'),
        description: t(
          'Please make sure both password fields match.',
          'দয়া করে নিশ্চিত করুন উভয় পাসওয়ার্ড ক্ষেত্র একরকম।'
        ),
        variant: 'destructive',
      });
      return;
    }

    // In real app, send data to backend
    toast({
      title: t('Registration Successful', 'নিবন্ধন সফল হয়েছে'),
      description: t(
        'Your account has been created successfully.',
        'আপনার একাউন্ট সফলভাবে তৈরি হয়েছে।'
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
              <UserPlus className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold">
              {t('Create an Account', 'একটি একাউন্ট তৈরি করুন')}
            </h1>
            <p className="text-muted-foreground text-sm">
              {t(
                'Join our platform to contribute to transparency and good governance.',
                'স্বচ্ছতা ও সুশাসনে অবদান রাখতে আমাদের প্ল্যাটফর্মে যোগ দিন।'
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

            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="name">{t('Full Name', 'পুরো নাম')}</Label>
              <Input
                id="name"
                type="text"
                placeholder={t('Enter your full name', 'আপনার পুরো নাম লিখুন')}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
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

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                {t('Confirm Password', 'পাসওয়ার্ড নিশ্চিত করুন')}
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder={t('Re-enter your password', 'আপনার পাসওয়ার্ড পুনরায় লিখুন')}
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                required
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              <CheckCircle className="mr-2 h-5 w-5" />
              {t('Register', 'নিবন্ধন করুন')}
            </Button>
          </form>

          {/* Bottom Link */}
          <div className="text-center text-sm text-muted-foreground">
            <p>
              {t('Already have an account?', 'একাউন্ট আছে?')}{' '}
              <a href="/login" className="text-primary hover:underline">
                {t('Login here', 'এখানে লগইন করুন')}
              </a>
            </p>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default Register;
