import type { Metadata } from "next";
import HomeSections from "./HomeSections";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMeta, organizationLd, eventLd } from "@/lib/seo";

export const metadata: Metadata = buildMeta({ path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={organizationLd()} />
      <JsonLd data={eventLd()} />
      <HomeSections />
    </>
  );
}
