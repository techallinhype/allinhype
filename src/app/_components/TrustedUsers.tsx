import Image from "next/image";

export default function TrustedUsers() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-4">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-[#0A0A0A]"
          >
            <Image
              src={`/Avatar-${index}.jpg`}
              alt={`Trusted User ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-sm md:text-base font-medium">
        <span className="font-medium text-white-100/[70%]">+5K</span>
        <div className="flex flex-row gap-2">
          <span className="text-white-100/[70%]">Users Trusted</span>
          <span className="text-white-100">All In Hype.</span>
        </div>
      </div>
    </div>
  );
}
