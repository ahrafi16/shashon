import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, AlertTriangle, MapPin, Calendar, DollarSign, Users, TrendingUp } from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const { t, language } = useLanguage();

  // Mock data - in real app, fetch based on id
  const project = {
    id: '2',
    name: { en: 'Primary School Renovation - Dhaka', bn: 'প্রাথমিক বিদ্যালয় সংস্কার - ঢাকা' },
    location: { en: 'Mohammadpur, Dhaka', bn: 'মোহাম্মদপুর, ঢাকা' },
    budget: 2000000,
    spent: 2100000,
    progress: 45,
    startDate: '2024-03-01',
    endDate: '2024-09-30',
    status: 'alert',
    description: {
      en: 'Complete renovation of the local primary school including new classrooms, washroom facilities, and playground equipment.',
      bn: 'নতুন শ্রেণীকক্ষ, ওয়াশরুম সুবিধা এবং খেলার মাঠের সরঞ্জাম সহ স্থানীয় প্রাথমিক বিদ্যালয়ের সম্পূর্ণ সংস্কার।'
    },
    responsible: {
      chairman: { en: 'Md. Rahman', bn: 'মো. রহমান' },
      member: { en: 'Mrs. Sultana', bn: 'মিসেস সুলতানা' },
      secretary: { en: 'Mr. Karim', bn: 'মিঃ করিম' }
    },
    transparencyScore: 72,
    milestones: [
      { name: { en: 'Foundation Work', bn: 'ভিত্তি কাজ' }, completed: true, date: '2024-03-15' },
      { name: { en: 'Structural Work', bn: 'কাঠামোগত কাজ' }, completed: true, date: '2024-05-01' },
      { name: { en: 'Interior Work', bn: 'অভ্যন্তরীণ কাজ' }, completed: false, date: '2024-07-15' },
      { name: { en: 'Final Inspection', bn: 'চূড়ান্ত পরিদর্শন' }, completed: false, date: '2024-09-20' }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('Back to Projects', 'প্রকল্পে ফিরে যান')}
          </Link>
        </Button>

        {/* Project Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">
                {language === 'en' ? project.name.en : project.name.bn}
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{language === 'en' ? project.location.en : project.location.bn}</span>
              </div>
            </div>
            <Badge variant="outline" className="bg-warning/10 text-destructive  border-warning/20 w-fit">
              <AlertTriangle className="h-3 w-3 mr-1" />
              {t('Alert', 'সতর্কতা')}
            </Badge>
          </div>

          {/* Alert Banner */}
          <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive  mt-0.5" />
            <div>
              <p className="font-semibold text-destructive  mb-1">
                {t('AI Alert: Data Inconsistency Detected', 'এআই সতর্কতা: ডেটা অসঙ্গতি সনাক্ত করা হয়েছে')}
              </p>
              <p className="text-sm text-destructive /90">
                {t(
                  'Project spending has exceeded the allocated budget. This requires immediate attention from authorities.',
                  'প্রকল্পের ব্যয় বরাদ্দকৃত বাজেট অতিক্রম করেছে। এটি কর্তৃপক্ষের তাৎক্ষণিক মনোযোগ প্রয়োজন।'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">{t('Budget', 'বাজেট')}</span>
            </div>
            <p className="text-2xl font-bold">৳{(project.budget / 100000).toFixed(1)}L</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">{t('Spent', 'ব্যয়িত')}</span>
            </div>
            <p className="text-2xl font-bold text-destructive ">৳{(project.spent / 100000).toFixed(1)}L</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">{t('Progress', 'অগ্রগতি')}</span>
            </div>
            <p className="text-2xl font-bold">{project.progress}%</p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">{t('Transparency', 'স্বচ্ছতা')}</span>
            </div>
            <p className="text-2xl font-bold">{project.transparencyScore}%</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">{t('Overview', 'সংক্ষিপ্ত বিবরণ')}</TabsTrigger>
            <TabsTrigger value="budget">{t('Budget', 'বাজেট')}</TabsTrigger>
            <TabsTrigger value="timeline">{t('Timeline', 'সময়রেখা')}</TabsTrigger>
            <TabsTrigger value="responsible">{t('Responsible', 'দায়িত্বশীল')}</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-3">{t('Project Description', 'প্রকল্পের বিবরণ')}</h3>
              <p className="text-muted-foreground">
                {language === 'en' ? project.description.en : project.description.bn}
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">{t('Progress Overview', 'অগ্রগতির সংক্ষিপ্ত বিবরণ')}</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t('Overall Progress', 'সামগ্রিক অগ্রগতি')}</span>
                  <span className="font-semibold">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-3" />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="budget" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">{t('Budget Breakdown', 'বাজেট বিভাজন')}</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t('Allocated Budget', 'বরাদ্দকৃত বাজেট')}</span>
                  <span className="font-semibold">৳{project.budget.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t('Money Spent', 'ব্যয়িত অর্থ')}</span>
                  <span className="font-semibold text-destructive ">৳{project.spent.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-muted-foreground">{t('Over Budget', 'বাজেট অতিক্রম')}</span>
                  <span className="font-semibold text-destructive">
                    ৳{(project.spent - project.budget).toLocaleString()}
                  </span>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">{t('Project Timeline', 'প্রকল্পের সময়রেখা')}</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{t('Start Date', 'শুরুর তারিখ')}:</span>
                  <span className="font-medium">{project.startDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{t('End Date', 'শেষের তারিখ')}:</span>
                  <span className="font-medium">{project.endDate}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <h4 className="font-semibold">{t('Milestones', 'মাইলস্টোন')}</h4>
                {project.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <div
                      className={`h-3 w-3 rounded-full ${
                        milestone.completed ? 'bg-success' : 'bg-muted-foreground/30'
                      }`}
                    />
                    <div className="flex-1">
                      <p className="font-medium">
                        {language === 'en' ? milestone.name.en : milestone.name.bn}
                      </p>
                      <p className="text-sm text-muted-foreground">{milestone.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="responsible" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">{t('Responsible Persons', 'দায়িত্বশীল ব্যক্তিবর্গ')}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-muted-foreground mt-1" />
                  <div>
                    <p className="font-semibold">{t('Chairman', 'চেয়ারম্যান')}</p>
                    <p className="text-muted-foreground">
                      {language === 'en' ? project.responsible.chairman.en : project.responsible.chairman.bn}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-muted-foreground mt-1" />
                  <div>
                    <p className="font-semibold">{t('Member', 'সদস্য')}</p>
                    <p className="text-muted-foreground">
                      {language === 'en' ? project.responsible.member.en : project.responsible.member.bn}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-muted-foreground mt-1" />
                  <div>
                    <p className="font-semibold">{t('Secretary', 'সচিব')}</p>
                    <p className="text-muted-foreground">
                      {language === 'en' ? project.responsible.secretary.en : project.responsible.secretary.bn}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
