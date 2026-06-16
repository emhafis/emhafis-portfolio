"use client";

import { useState } from "react";

import { Container } from "@/components/layout/container";

import { activities } from "@/data/activities";

import { Activity } from "@/types/activity";

import { ActivityCard } from "@/components/activity/activity-card";

import { ActivityDialog } from "@/components/activity/activity-dialog";

export function Activities() {
  const [
    selected,
    setSelected,
  ] = useState<Activity | null>(
    null
  );

  return (
    <section
      id="activities"
      className="
        py-24
        bg-gray-50
        scroll-mt-20
      "
    >
      <Container>

        {/* Header */}
        <div
          className="
            mb-12
            flex
            flex-col
            gap-6
            sm:flex-row
            sm:items-end
            sm:justify-between
          "
        >
          <div className="max-w-xl">

            <h2
              className="
                text-4xl
                font-bold
                tracking-tight
              "
            >
              Activities
            </h2>

            <p
              className="
                mt-4
                text-muted-foreground
              "
            >
              Experiences beyond digital work —
              community involvement, leadership,
              social initiatives, and moments that
              shaped how I collaborate and grow.
            </p>

          </div>

          {/* <div
            className="
              text-sm
              text-muted-foreground
            "
          >
            {activities.length} Experiences
          </div> */}
        </div>

        {/* Grid */}
        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            lg:grid-cols-3
          "
        >
          {activities.map(
            (activity) => (
              <ActivityCard
                key={
                  activity.title
                }
                activity={
                  activity
                }
                onClick={() =>
                  setSelected(
                    activity
                  )
                }
              />
            )
          )}
        </div>

        {/* Modal */}
        <ActivityDialog
          activity={selected}
          open={!!selected}
          onOpenChange={(
            open
          ) =>
            !open &&
            setSelected(
              null
            )
          }
        />

      </Container>
    </section>
  );
}