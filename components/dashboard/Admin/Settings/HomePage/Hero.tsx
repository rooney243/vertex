"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { editHero } from "@/actions/admin/settings/homePage/heroSection/edit-hero-home-page";

type HeroData = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
};

type Props = {
  initialData: HeroData;
};

const Hero = ({ initialData }: Props) => {

    
  const [hero, setHero] = useState(initialData);
const [previewImage,setPreviewImage]=useState(initialData?.imageUrl)
  const [editing, setEditing] = useState({
    title: false,
    description: false,
    imageUrl: false,
    primaryButtonText: false,
    primaryButtonLink: false,
    secondaryButtonText: false,
    secondaryButtonLink: false,
  });

  const updateValue = (key: keyof HeroData, value: string | File) => {
    setHero((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleEdit = (key: keyof typeof editing) => {
    setEditing((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="w-full p-6 max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Home Page Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage the content displayed in the hero section.
        </p>
      </div>

      <div className=" bg-background">
        <div className="border-b p-6">
          <h2 className="text-lg font-semibold">Hero Section</h2>
          <p className="text-sm text-muted-foreground">
            Customize the main section of your home page.
          </p>
        </div>

        <div className="divide-y">
          {/* Title */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div className="flex-1">
              <p className="text-sm font-medium">Title</p>

              {editing.title ? (
                <Input
                  value={hero?.title ?? ''}
                  onChange={(e) => updateValue("title", e.target.value)}
                  className="mt-2 max-w-xl"
                />
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  {hero?.title}
                </p>
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => toggleEdit("title")}
            >
              {editing.title ? "Done" : "Edit"}
            </Button>
          </div>

          {/* Description */}
          <div className="flex items-start justify-between gap-6 p-6">
            <div className="flex-1">
              <p className="text-sm font-medium">Description</p>

              {editing.description ? (
                <Textarea
                  value={hero?.description}
                  onChange={(e) =>
                    updateValue("description", e.target.value)
                  }
                  className="mt-2 max-w-xl"
                />
              ) : (
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                  {hero?.description}
                </p>
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => toggleEdit("description")}
            >
              {editing.description ? "Done" : "Edit"}
            </Button>
          </div>

          {/* Image */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div>
              <p className="text-sm font-medium">Hero Image</p>

              <div className="mt-3">
                {hero?.imageUrl && (
                  <Image
                    src={previewImage}
                    alt="Hero"
                    width={180}
                    height={100}
                    className="h-24 w-44 rounded-md border object-cover"
                  />
                )}
              </div>

              {editing.imageUrl && (
                <Input
                  type="file"
                  accept="image/*"
                  className="mt-3 max-w-xl"
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (!file) return;

                    const previewUrl = URL.createObjectURL(file);
                    setPreviewImage(previewUrl)
                    updateValue("imageUrl", file);
                  }}
                />
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => toggleEdit("imageUrl")}
            >
              {editing.imageUrl ? "Done" : "Edit"}
            </Button>
          </div>

          {/* Primary Button Text */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div className="flex-1">
              <p className="text-sm font-medium">Primary Button Text</p>

              {editing.primaryButtonText ? (
                <Input
                  value={hero?.primaryButtonText ?? ''}
                  onChange={(e) =>
                    updateValue("primaryButtonText", e.target.value)
                  }
                  className="mt-2 max-w-xl"
                />
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  {hero?.primaryButtonText}
                </p>
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => toggleEdit("primaryButtonText")}
            >
              {editing.primaryButtonText ? "Done" : "Edit"}
            </Button>
          </div>

          {/* Primary Button Link */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div className="flex-1">
              <p className="text-sm font-medium">Primary Button Link</p>

              {editing.primaryButtonLink ? (
                <Input
                  value={hero.primaryButtonLink ?? ''}
                  onChange={(e) =>
                    updateValue("primaryButtonLink", e.target.value)
                  }
                  className="mt-2 max-w-xl"
                />
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  {hero?.primaryButtonLink}
                </p>
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => toggleEdit("primaryButtonLink")}
            >
              {editing.primaryButtonLink ? "Done" : "Edit"}
            </Button>
          </div>

          {/* Secondary Button Text */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div className="flex-1">
              <p className="text-sm font-medium">Secondary Button Text</p>

              {editing.secondaryButtonText ? (
                <Input
                  value={hero.secondaryButtonText ?? ''}
                  onChange={(e) =>
                    updateValue("secondaryButtonText", e.target.value)
                  }
                  className="mt-2 max-w-xl"
                />
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  {hero?.secondaryButtonText}
                </p>
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => toggleEdit("secondaryButtonText")}
            >
              {editing.secondaryButtonText ? "Done" : "Edit"}
            </Button>
          </div>

          {/* Secondary Button Link */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div className="flex-1">
              <p className="text-sm font-medium">Secondary Button Link</p>

              {editing.secondaryButtonLink ? (
                <Input
                  value={hero.secondaryButtonLink ?? ''}
                  onChange={(e) =>
                    updateValue("secondaryButtonLink", e.target.value)
                  }
                  className="mt-2 max-w-xl"
                />
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  {hero?.secondaryButtonLink}
                </p>
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => toggleEdit("secondaryButtonLink")}
            >
              {editing.secondaryButtonLink ? "Done" : "Edit"}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
       <Button
  onClick={async () => {
    await editHero(hero);
  }}
>
  Save Changes
</Button>
      </div>
    </div>
  );
};

export default Hero;