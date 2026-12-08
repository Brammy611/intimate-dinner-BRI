import { Invitation } from "@/components/Invitation";

/** Link tamu: /?to=<token> */
export default function Home({ searchParams }: PageProps<"/">) {
  const token = searchParams.then((sp) => sp.to);
  return <Invitation token={token} />;
}
