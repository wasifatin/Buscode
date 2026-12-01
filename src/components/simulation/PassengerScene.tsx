import { ShieldCheck, Ticket, UserCheck } from '@phosphor-icons/react';
import { useLanguage } from '@/hooks/useLanguage';

interface PassengerSceneProps {
  stepIndex: number;
  completed: boolean;
  accuracy: number;
}

export function PassengerScene({ stepIndex, completed, accuracy }: PassengerSceneProps) {
  const { language, num } = useLanguage();

  const statusText = completed
    ? language === 'bn'
      ? 'গন্তব্যে নিরাপদ অবতরণ'
      : 'Arrived at University Plaza'
    : stepIndex === 0
    ? language === 'bn'
      ? 'স্টপে অপেক্ষমাণ'
      : 'Waiting at Arrival Bay'
    : stepIndex === 1
    ? language === 'bn'
      ? 'বাসে ওঠার প্রস্তুতি'
      : 'Preparing to Board B-04'
    : stepIndex === 2
    ? language === 'bn'
      ? 'যাত্রী আসনস্থ (ভাড়া বাকি)'
      : 'Aboard Cabin (Fare Pending)'
    : stepIndex === 3
    ? language === 'bn'
      ? 'টিকিট যাচাই সম্পন্ন'
      : 'Fare Verified (25 BDT*)'
    : language === 'bn'
    ? 'নামার প্রস্তুতি চলছে'
    : 'Approaching Exit Stop';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#0B1713] p-3.5 flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-[#10221B] border border-[#35D6A0]/35 flex items-center justify-center text-[#35D6A0] shrink-0">
          <UserCheck size={18} weight="duotone" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase text-[#9CAFA5]">
            {language === 'bn' ? 'যাত্রী অবস্থা' : 'PASSENGER STATE'}
          </p>
          <p className="text-xs font-semibold text-[#F1F7F3] truncate">{statusText}</p>
        </div>
      </div>

      <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#0B1713] p-3.5 flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-[#10221B] border border-[#35D6A0]/35 flex items-center justify-center text-[#83E8C0] shrink-0">
          <Ticket size={18} weight="duotone" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase text-[#9CAFA5]">
            {language === 'bn' ? 'টিকিট স্ট্যাটাস' : 'SIMULATED TICKET'}
          </p>
          <p className="text-xs font-semibold text-[#F1F7F3] truncate">
            {stepIndex >= 3 || completed
              ? language === 'bn'
                ? 'ইস্যু করা হয়েছে (২৫ টাকা*)'
                : 'Issued — 25 BDT*'
              : language === 'bn'
              ? 'এখনো বাকি'
              : 'Not Yet Paid'}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[rgba(150,190,170,0.14)] bg-[#0B1713] p-3.5 flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-[#10221B] border border-[#35D6A0]/35 flex items-center justify-center text-[#35D6A0] shrink-0">
          <ShieldCheck size={18} weight="duotone" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase text-[#9CAFA5]">
            {language === 'bn' ? 'নির্ভুলতা স্কোর' : 'DECISION ACCURACY'}
          </p>
          <p className="text-xs font-semibold font-mono text-[#83E8C0] tabular-nums">
            {accuracy > 0 ? `${num(accuracy)}%` : '—'}
          </p>
        </div>
      </div>
    </div>
  );
}
