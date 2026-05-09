import { getClinicSchema, getWebSiteSchema } from "@/lib/schema";

export default function JsonLd() {
  const clinicSchema = getClinicSchema();
  const websiteSchema = getWebSiteSchema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
