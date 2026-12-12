import { ServiceView } from "@/components/service-view";
import { pageMetadata, serviceByPath } from "@/lib/site";

const service = serviceByPath("/electrozapravka");

export const metadata = pageMetadata(service);

export default function Page() {
  return <ServiceView service={service} />;
}
