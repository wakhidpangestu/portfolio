import type { Metadata } from "next";
import { CvDocument } from "@/components/cv-document";
import { CV_DATA } from "@/data/cv";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "CV",
  description: `${CV_DATA.name} - ${CV_DATA.headline}. S1 Informatics Engineering, Universitas Indraprasta PGRI (UNINDRA).`,
  alternates: {
    canonical: `${PROFILE.url}/cv`,
  },
  openGraph: {
    title: `CV | ${CV_DATA.name}`,
    description: `${CV_DATA.headline} - ${CV_DATA.location}.`,
    url: `${PROFILE.url}/cv`,
    type: "profile",
  },
};

export default function CvPage() {
  return <CvDocument />;
}
