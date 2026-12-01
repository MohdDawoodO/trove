import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import AddItemDialog from "@/components/item/add-item-dialog";

export const instant = false;

export default async function AppPage() {
  const session = await auth();

  if (!session) {
    redirect("/");
  }

  return (
    <div className="relative flex-1">
      items <AddItemDialog userID={session.user.id} />
    </div>
  );
}
