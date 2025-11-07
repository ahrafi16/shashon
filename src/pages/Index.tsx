import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StatCard from '@/components/StatCard';
import { Button } from '@/components/ui/button';
import { Search, AlertCircle, FolderKanban, DollarSign, TrendingUp } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

const Index = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-hero">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-secondary/90" />
          <div className="container relative py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-white">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  {t(
                    'Praja-Shason',
                    'প্রজা-শাসন'
                  )}
                </h1>
                <p className="text-xl md:text-2xl opacity-95">
                  {t(
                    'People-Powered Transparency Platform',
                    'জনগণ-চালিত স্বচ্ছতা প্ল্যাটফর্ম'
                  )}
                </p>
                <p className="text-lg opacity-90 max-w-xl">
                  {t(
                    'Ensuring transparency and accountability in local development projects across Bangladesh.',
                    'বাংলাদেশ জুড়ে স্থানীয় উন্নয়ন প্রকল্পে স্বচ্ছতা এবং জবাবদিহিতা নিশ্চিত করা।'
                  )}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-primary hover:bg-white/90 font-semibold shadow-lg"
                  >
                    <Link to="/projects">
                      <Search className="mr-2 h-5 w-5" />
                      {t('Track Projects', 'প্রকল্প ট্র্যাক করুন')}
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm font-semibold"
                  >
                    <Link to="/report">
                      <AlertCircle className="mr-2 h-5 w-5" />
                      {t('Report Corruption', 'দুর্নীতি রিপোর্ট করুন')}
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <img
                  src={heroImage}
                  alt={t('Citizens monitoring projects', 'নাগরিকরা প্রকল্প পর্যবেক্ষণ করছেন')}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="container py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard
              title={t('Total Projects', 'মোট প্রকল্প')}
              value="1,247"
              icon={FolderKanban}
              trend={{ value: '+12% this month', positive: true }}
            />
            <StatCard
              title={t('Funds Allocated', 'বরাদ্দকৃত তহবিল')}
              value="৳48.5 Cr"
              icon={DollarSign}
              trend={{ value: '+8% this quarter', positive: true }}
            />
            <StatCard
              title={t('Transparency Score', 'স্বচ্ছতা স্কোর')}
              value="87%"
              icon={TrendingUp}
              trend={{ value: '+3% improvement', positive: true }}
            />
          </div>
        </section>

        {/* Mission Section */}
        <section className="bg-muted py-12 md:py-16">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                {t('Our Mission', 'আমাদের লক্ষ্য')}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t(
                  'We believe in empowering citizens with information. By making government development projects transparent and accessible, we enable communities to hold their leaders accountable and ensure that public funds are used for the public good.',
                  'আমরা তথ্য দিয়ে নাগরিকদের ক্ষমতায়নে বিশ্বাস করি। সরকারি উন্নয়ন প্রকল্পগুলিকে স্বচ্ছ এবং সহজলভ্য করে, আমরা সম্প্রদায়গুলিকে তাদের নেতাদের জবাবদিহি করতে এবং জনসাধারণের তহবিল জনকল্যাণে ব্যয় হয় তা নিশ্চিত করতে সক্ষম করি।'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container py-12 md:py-16">
          <div className="bg-gradient-card rounded-2xl p-8 md:p-12 text-center shadow-card">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('Join the Movement', 'আন্দোলনে যোগ দিন')}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t(
                'Together, we can build a more transparent and accountable Bangladesh.',
                'একসাথে, আমরা আরও স্বচ্ছ এবং জবাবদিহিমূলক বাংলাদেশ গড়তে পারি।'
              )}
            </p>
            <Button asChild size="lg" className="font-semibold">
              <Link to="/projects">
                {t('Get Started', 'শুরু করুন')}
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
