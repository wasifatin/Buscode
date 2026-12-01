import { Compass, House } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { useLanguage } from '@/hooks/useLanguage';

export function NotFoundPage() {
  const { language } = useLanguage();

  return (
    <div className="min-h-dvh bg-[#07110E] text-[#F1F7F3] flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-3xl border border-[rgba(150,190,170,0.2)] bg-[#0B1713] p-7 text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#35D6A0]">
          404 // CORRIDOR NOT FOUND
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold">
          {language === 'bn' ? 'অজানা গন্তব্য সংকেত' : 'Signal Outside Earth-01 Route'}
        </h1>
        <p className="text-sm text-[#9CAFA5] leading-relaxed">
          {language === 'bn'
            ? 'আপনি যে রুট বা পাতায় যেতে চাইছেন তা বাসকোড সিস্টেমে পাওয়া যায়নি।'
            : 'The requested transit coordinate does not exist in the BUSCODE onboarding network.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
          <Link to="/dashboard">
            <Button className="w-full sm:w-auto">
              <Compass size={16} aria-hidden="true" />
              {language === 'bn' ? 'ড্যাশবোর্ডে ফিরুন' : 'Mission Dashboard'}
            </Button>
          </Link>
          <Link to="/">
            <Button variant="secondary" className="w-full sm:w-auto">
              <House size={16} aria-hidden="true" />
              {language === 'bn' ? 'হোম পেজ' : 'First Contact'}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
