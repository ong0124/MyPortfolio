"use client";

import type { HTMLAttributes } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

import { cn } from "@/app/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog";

const ProfileImage = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-10 w-48 h-48 md:w-64 md:h-64", className)} {...props}>
    <Dialog>
      <DialogTrigger render={
          <button
            type="button"
            aria-label="Click to enlarge CV preview"
            className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-accent"
          />
        }
      >
          <Image
            src="./myCV.png"
            alt="Preview of my CV"
            fill
            sizes="(min-width: 768px) 256px, 192px"
            className="object-cover object-[50%_20%] transition duration-300 group-hover:blur-sm group-focus-visible:blur-sm"
          />

          {/* 提示层 */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/30 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="size-6" />
            <span className="text-sm font-semibold">Click to enlarge</span>
          </div>
      </DialogTrigger>

      <DialogContent className="max-w-3xl p-2 sm:max-w-3xl">
        <DialogTitle className="sr-only">CV preview</DialogTitle>
        <Image
          src="./myCV.png"
          alt="CV preview"
          width={1200}
          height={1700}
          className="h-auto max-h-[85vh] w-full rounded-md object-contain"
        />
      </DialogContent>
    </Dialog>
  </div>
);

export default ProfileImage;