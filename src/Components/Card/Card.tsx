import { cn } from "@/utils/cn";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn("card-glass p-4 rounded-2xl bg-[#FFFFFF14]!", className)}
    >
      {children}
    </div>
  );
}
