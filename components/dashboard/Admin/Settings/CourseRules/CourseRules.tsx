"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

import CourseApproval from "./CourseApproval";
import CoursePricing from "./CoursePricing";
import RevenueDistribution from "./RevenueDistribution";
import CourseContentRequirements from "./CourseContentRequirements";
import { editCourseRules } from "@/actions/admin/settings/courseRules/edit-course-rules";

export type CourseRulesData = {
  courseApproval: {
    id: string;
    requireApproval: boolean;
  };

  coursePricing: {
    id: string;
    allowFreeCourses: boolean;
    allowPaidCourses: boolean;
    minPrice: number;
    MaxPrice: number;
  };

  revenueplatform: {
    id: string;
    platformShare: number;
  };

  courseRequirements: {
    id: string;
    description: boolean;
    image: boolean;
    category: boolean;
    tag: boolean;
    section: boolean;
    lesson: boolean;
    project: boolean;
    quiz: boolean;
  };
};

type Props = {
  initialRules: CourseRulesData;
  platform: {
    defaultCurrency: string;
  } | null;
};

const defaultRules: CourseRulesData = {
  courseApproval: {
    id: "",
    requireApproval: false,
  },

  coursePricing: {
    id: "",
    allowFreeCourses: false,
    allowPaidCourses: false,
    minPrice: 0,
    MaxPrice: 0,
  },

  revenueplatform: {
    id: "",
    platformShare: 0,
  },

  courseRequirements: {
    id: "",
    description: false,
    image: false,
    category: false,
    tag: false,
    section: false,
    lesson: false,
    project: false,
    quiz: false,
  },
};

const CourseRules = ({ initialRules, platform }: Props) => {
  const [rules, setRules] = useState<CourseRulesData>(
    initialRules ?? defaultRules
  );

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    try {
      setSaving(true);

      await editCourseRules(rules);

    } finally {
      setSaving(false);
    }
  };


  return (
    <div className="w-full max-w-5xl space-y-8">

      <div>
        <h1 className="text-2xl font-semibold">
          Course Rules
        </h1>

        <p className="text-sm text-muted-foreground">
          Configure the rules that control how courses are created and published.
        </p>
      </div>


      <div className="divide-y">

        <CourseApproval
          value={rules.courseApproval.requireApproval}
          onChange={(value) =>
            setRules((prev) => ({
              ...prev,
              courseApproval: {
                ...prev.courseApproval,
                requireApproval: value,
              },
            }))
          }
        />


        <CoursePricing
          {...rules.coursePricing}
          platform={platform}
          onChange={(value) =>
            setRules((prev) => ({
              ...prev,
              coursePricing: {
                ...prev.coursePricing,
                ...value,
              },
            }))
          }
        />


        <RevenueDistribution
          platformShare={rules.revenueplatform.platformShare}
          onChange={(value) =>
            setRules((prev) => ({
              ...prev,
              revenueplatform: {
                ...prev.revenueplatform,
                platformShare: value,
              },
            }))
          }
        />


        <CourseContentRequirements
          {...rules.courseRequirements}
          onChange={(value) =>
            setRules((prev) => ({
              ...prev,
              courseRequirements: {
                ...prev.courseRequirements,
                ...value,
              },
            }))
          }
        />

      </div>


      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

    </div>
  );
};

export default CourseRules;