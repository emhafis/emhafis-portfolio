"use client";

import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

import { Activity } from "@/types/activity";

import { ProjectCarousel } from "@/components/project/project-carousel";

interface Props {
  open: boolean;

  onOpenChange: (
    open: boolean
  ) => void;

  activity: Activity | null;
}

export function ActivityDialog({
  open,
  onOpenChange,
  activity,
}: Props) {
  if (!activity) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent
        className="
          max-h-[85vh]
          overflow-hidden
          rounded-3xl
          p-0
          sm:max-w-3xl
        "
      >

        <div
          className="
            overflow-y-auto
            max-h-[85vh]
          "
        >

          {/* Gallery */}
          <div
            className="
              overflow-hidden
            "
          >
            {activity.images?.length ? (
              <div
                className="
                  px-10
                  pt-10
                "
              >
                <ProjectCarousel
                  images={
                    activity.images
                  }
                  title={
                    activity.title
                  }
                />
              </div>
            ) : (
              <div
                className="
                  aspect-[16/8]
                  bg-muted
                "
              />
            )}
          </div>

          {/* Content */}
          <div
            className="
              px-10
              py-8
            "
          >
            <p
              className="
                text-sm
                text-muted-foreground
              "
            >
              {activity.year}
            </p>

            <h2
              className="
                mt-2
                text-3xl
                font-bold
                tracking-tight
              "
            >
              {activity.title}
            </h2>

            {(activity.organization ||
              activity.role) && (
              <p
                className="
                  mt-3
                  text-sm
                  text-muted-foreground
                "
              >
                {[
                  activity.organization,
                  activity.role,
                ]
                  .filter(Boolean)
                  .join(" - ")}
              </p>
            )}

            <div
              className="
                mt-3
                max-w-2xl
              "
            >
              <p
                className="
                  text-muted-foreground
                "
              >
                {activity.description}
              </p>
            </div>

          </div>

        </div>

      </DialogContent>
    </Dialog>
  );
}