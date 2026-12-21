import type { HTMLAttributes } from "react";
import Image from "next/image";

import { cn } from "@/app/lib/utils";

const ProfileImage = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-10 w-48 h-48 md:w-64 md:h-64", className)} {...props}>
    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-accent">
      <Image
        src="./avatar.jpg"
        alt="Profile photo"
        fill
        sizes="(min-width: 768px) 256px, 192px"
        className="object-cover"
      />
    </div>
  </div>
);

export default ProfileImage;