import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-45 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-[#35D6A0] focus-visible:outline-offset-2 select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-[#35D6A0] text-[#07110E] hover:bg-[#52E0B0] shadow-[0_0_24px_-8px_rgba(53,214,160,0.55)] font-semibold',
        secondary:
          'bg-[#10221B] text-[#F1F7F3] border border-[rgba(150,190,170,0.2)] hover:border-[#35D6A0]/55 hover:bg-[#152C23]',
        ghost:
          'bg-transparent text-[#9CAFA5] hover:text-[#F1F7F3] hover:bg-[#10221B]/80',
        outline:
          'bg-transparent text-[#83E8C0] border border-[#35D6A0]/35 hover:bg-[#35D6A0]/10 hover:border-[#35D6A0]/65',
        danger:
          'bg-[#E57A6D]/15 text-[#F3A59B] border border-[#E57A6D]/35 hover:bg-[#E57A6D]/25',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-sm sm:text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
