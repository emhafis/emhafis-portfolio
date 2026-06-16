"use client";

import Image from "next/image";

import { Card } from "@/components/ui/card";

import { Activity } from "@/types/activity";

interface ActivityCardProps {
  activity: Activity;
  onClick: () => void;
}

export function ActivityCard({
  activity,
  onClick,
}: ActivityCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full h-full text-left"
    >
      <Card
        className="
          h-full
          overflow-hidden
          flex
          flex-col
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-lg
          py-0
        "
      >
        <div
          className="
            aspect-video
            overflow-hidden
            shrink-0
          "
        >
          <Image
            src={
              activity.images?.[0] ??
              "/placeholder-project.png"
            }
            alt={activity.title}
            width={1200}
            height={675}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              hover:scale-105
            "
          />
        </div>

        <div
          className="
            flex
            flex-1
            flex-col
            p-6
          "
        >
          <p className="text-sm text-muted-foreground">
            {activity.year}
          </p>

          <h3 className="mt-2 text-xl font-semibold">
            {activity.title}
          </h3>

          <p
            className="
              mt-3
              line-clamp-3
              text-muted-foreground
            "
          >
            {activity.description}
          </p>
        </div>
      </Card>
    </button>
  );
}