import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Shield, AlertCircle, CheckCircle } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const Report = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    projectName: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In real app, send to backend
    setSubmitted(true);
    toast({
      title: t('Report Submitted', 'রিপোর্ট জমা দেওয়া হয়েছে'),
      description: t(
        'Your report has been sent to the Anti-Corruption Commission (ACC).',
        'আপনার রিপোর্ট দুর্নীতি দমন কমিশনে (এসিসি) পাঠানো হয়েছে।'
      ),
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-16 flex items-center justify-center">
          <Card className="p-8 max-w-md text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-2xl font-bold">
              {t('Report Submitted Successfully', 'রিপোর্ট সফলভাবে জমা দেওয়া হয়েছে')}
            </h2>
            <p className="text-muted-foreground">
              {t(
                'Your anonymous report has been sent to the Anti-Corruption Commission. They will investigate the matter.',
                'আপনার বেনামী রিপোর্ট দুর্নীতি দমন কমিশনে পাঠানো হয়েছে। তারা বিষয়টি তদন্ত করবে।'
              )}
            </p>
            <Button onClick={() => setSubmitted(false)} className="w-full">
              {t('Submit Another Report', 'আরেকটি রিপোর্ট জমা দিন')}
            </Button>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="h-16 w-16 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {t('Report Corruption', 'দুর্নীতি রিপোর্ট করুন')}
            </h1>
            <p className="text-muted-foreground">
              {t(
                'Your identity will be kept anonymous. Help us maintain transparency.',
                'আপনার পরিচয় গোপন রাখা হবে। আমাদের স্বচ্ছতা বজায় রাখতে সাহায্য করুন।'
              )}
            </p>
          </div>

          {/* Info Banner */}
          <Card className="p-4 mb-8 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-primary mb-1">
                  {t('Anonymous Reporting', 'বেনামী রিপোর্টিং')}
                </p>
                <p className="text-muted-foreground">
                  {t(
                    'This form is completely anonymous. No personal information will be collected or stored.',
                    'এই ফর্মটি সম্পূর্ণ বেনামী। কোনো ব্যক্তিগত তথ্য সংগৃহীত বা সংরক্ষণ করা হবে না।'
                  )}
                </p>
              </div>
            </div>
          </Card>

          {/* Report Form */}
          <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="projectName">
                  {t('Project Name', 'প্রকল্পের নাম')} *
                </Label>
                <Select
                  value={formData.projectName}
                  onValueChange={(value) => setFormData({ ...formData, projectName: value })}
                  required
                >
                  <SelectTrigger id="projectName">
                    <SelectValue placeholder={t('Select a project', 'একটি প্রকল্প নির্বাচন করুন')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rural-road-jessore">
                      {t('Rural Road Construction - Jessore', 'গ্রামীণ সড়ক নির্মাণ - যশোর')}
                    </SelectItem>
                    <SelectItem value="school-dhaka">
                      {t('Primary School Renovation - Dhaka', 'প্রাথমিক বিদ্যালয় সংস্কার - ঢাকা')}
                    </SelectItem>
                    <SelectItem value="water-chittagong">
                      {t('Water Supply System - Chittagong', 'পানি সরবরাহ ব্যবস্থা - চট্টগ্রাম')}
                    </SelectItem>
                    <SelectItem value="health-sylhet">
                      {t('Community Health Center - Sylhet', 'কমিউনিটি স্বাস্থ্য কেন্দ্র - সিলেট')}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">
                  {t('Description', 'বিবরণ')} *
                </Label>
                <Textarea
                  id="description"
                  placeholder={t(
                    'Please describe the issue in detail...',
                    'অনুগ্রহ করে বিস্তারিতভাবে সমস্যাটি বর্ণনা করুন...'
                  )}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-[200px]"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  {t(
                    'Include as many details as possible to help investigators.',
                    'তদন্তকারীদের সাহায্য করার জন্য যতটা সম্ভব বিস্তারিত অন্তর্ভুক্ত করুন।'
                  )}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="attachment">
                  {t('Attachment (Optional)', 'সংযুক্তি (ঐচ্ছিক)')}
                </Label>
                <Input
                  id="attachment"
                  type="file"
                  accept="image/*,video/*"
                  className="cursor-pointer"
                />
                <p className="text-xs text-muted-foreground">
                  {t(
                    'You can attach images or videos as evidence.',
                    'আপনি প্রমাণ হিসাবে ছবি বা ভিডিও সংযুক্ত করতে পারেন।'
                  )}
                </p>
              </div>

              <Button type="submit" className="w-full" size="lg">
                {t('Submit Anonymously', 'বেনামীভাবে জমা দিন')}
              </Button>
            </form>
          </Card>

          {/* Bottom Info */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>
              {t(
                'Reports are sent directly to the Anti-Corruption Commission (ACC) for investigation.',
                'রিপোর্টগুলি তদন্তের জন্য সরাসরি দুর্নীতি দমন কমিশনে (এসিসি) পাঠানো হয়।'
              )}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Report;
