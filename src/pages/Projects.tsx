import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Search, Filter, AlertTriangle, MapPin, Calendar } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Mock data
const mockProjects = [
  {
    id: '1',
    name: { en: 'Rural Road Construction - Jessore', bn: 'গ্রামীণ সড়ক নির্মাণ - যশোর' },
    location: { en: 'Jessore Sadar, Jessore', bn: 'যশোর সদর, যশোর' },
    budget: 5000000,
    spent: 3500000,
    progress: 70,
    startDate: '2024-01-15',
    endDate: '2024-12-31',
    status: 'ongoing',
  },
  {
    id: '2',
    name: { en: 'Primary School Renovation - Dhaka', bn: 'প্রাথমিক বিদ্যালয় সংস্কার - ঢাকা' },
    location: { en: 'Mohammadpur, Dhaka', bn: 'মোহাম্মদপুর, ঢাকা' },
    budget: 2000000,
    spent: 2100000,
    progress: 45,
    startDate: '2024-03-01',
    endDate: '2024-09-30',
    status: 'alert',
  },
  {
    id: '3',
    name: { en: 'Water Supply System - Chittagong', bn: 'পানি সরবরাহ ব্যবস্থা - চট্টগ্রাম' },
    location: { en: 'Patenga, Chittagong', bn: 'পতেঙ্গা, চট্টগ্রাম' },
    budget: 8000000,
    spent: 7900000,
    progress: 98,
    startDate: '2023-06-01',
    endDate: '2024-05-31',
    status: 'completed',
  },
  {
    id: '4',
    name: { en: 'Community Health Center - Sylhet', bn: 'কমিউনিটি স্বাস্থ্য কেন্দ্র - সিলেট' },
    location: { en: 'Biswanath, Sylhet', bn: 'বিশ্বনাথ, সিলেট' },
    budget: 3500000,
    spent: 1200000,
    progress: 30,
    startDate: '2024-02-01',
    endDate: '2025-01-31',
    status: 'ongoing',
  },
];

const Projects = () => {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ongoing':
        return (
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            {t('Ongoing', 'চলমান')}
          </Badge>
        );
      case 'completed':
        return (
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            {t('Completed', 'সম্পন্ন')}
          </Badge>
        );
      case 'alert':
        return (
          <Badge variant="outline" className="bg-warning/10 text-destructive  border-warning/20">
            <AlertTriangle className="h-3 w-3 mr-1" />
            {t('Alert', 'সতর্কতা')}
          </Badge>
        );
      default:
        return null;
    }
  };

  const filteredProjects = mockProjects.filter((project) => {
    const matchesSearch =
      project.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.name.bn.includes(searchQuery) ||
      project.location.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.bn.includes(searchQuery);

    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {t('Development Projects', 'উন্নয়ন প্রকল্পসমূহ')}
          </h1>
          <p className="text-muted-foreground">
            {t(
              'Track and monitor government development projects across Bangladesh',
              'বাংলাদেশ জুড়ে সরকারি উন্নয়ন প্রকল্প ট্র্যাক এবং পর্যবেক্ষণ করুন'
            )}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t(
                'Search by project name, union, or upazila...',
                'প্রকল্পের নাম, ইউনিয়ন বা উপজেলা দিয়ে খুঁজুন...'
              )}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[200px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('All Status', 'সব স্ট্যাটাস')}</SelectItem>
              <SelectItem value="ongoing">{t('Ongoing', 'চলমান')}</SelectItem>
              <SelectItem value="completed">{t('Completed', 'সম্পন্ন')}</SelectItem>
              <SelectItem value="alert">{t('Alert', 'সতর্কতা')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-start gap-3">
                    <h3 className="text-xl font-semibold">
                      {language === 'en' ? project.name.en : project.name.bn}
                    </h3>
                    {getStatusBadge(project.status)}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">
                      {language === 'en' ? project.location.en : project.location.bn}
                    </span>
                  </div>
                </div>
                <Button asChild>
                  <Link to={`/projects/${project.id}`}>
                    {t('View Details', 'বিস্তারিত দেখুন')}
                  </Link>
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{t('Budget', 'বাজেট')}</span>
                    <span className="font-semibold">৳{(project.budget / 100000).toFixed(2)} L</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{t('Spent', 'ব্যয়িত')}</span>
                    <span className="font-semibold">৳{(project.spent / 100000).toFixed(2)} L</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {project.startDate} → {project.endDate}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t('Progress', 'অগ্রগতি')}</span>
                  <span className="font-semibold">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
              </div>

              {project.status === 'alert' && (
                <div className="mt-4 p-3 rounded-lg bg-warning/10 border border-warning/20 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive  mt-0.5" />
                  <p className="text-sm text-destructive ">
                    {t(
                      'AI Alert: Project spending exceeds budget or showing unusual patterns',
                      'এআই সতর্কতা: প্রকল্প ব্যয় বাজেট অতিক্রম করেছে বা অস্বাভাবিক প্যাটার্ন দেখাচ্ছে'
                    )}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {t('No projects found matching your search.', 'আপনার অনুসন্ধানের সাথে কোনো প্রকল্প পাওয়া যায়নি।')}
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
