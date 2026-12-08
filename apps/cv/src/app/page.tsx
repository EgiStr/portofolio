import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CvPage } from "@/components/CvPage";
import { forWeb, getPrimaryCv } from "@/lib/cv";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const cv = await getPrimaryCv();
  if (!cv) return {};
  const h = cv.content.header;
  return {
    title: { absolute: `${h.name} | ${h.headline ?? "CV"}` },
    // Not the summary: employer names in the CV body stay out of search snippets.
    description: `CV of ${h.name}, ${h.headline ?? "AI Engineer"}. Read it online or download the PDF.`,
  };
}

export default async function Home() {
  const cv = await getPrimaryCv();
  if (!cv) notFound();
  return <CvPage cv={forWeb(cv)} pdfPath="/pdf" />;
}
