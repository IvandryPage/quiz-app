import { getActiveUser } from "@/lib/utils"
import { Button } from "../ui/button"
import { logout } from "@/lib/auth";
import { redirect } from "next/navigation";

export default function SiteNavbar() {
  const user = getActiveUser();
  const handleLogout = () => {
    logout()
    redirect('/login')
  }
  return (
    <nav className="flex justify-between items-center w-[90vw] md:w-[60vw] px-6 py-4 mb-8 sticky top-0 z-10 mx-auto">
      <div className="uppercase text-2xl font-bold tracking-widest font-heading">
        {user}
      </div>
      <Button
        variant="outline"
        className="border-2 border-foreground rounded-none font-bold hover:bg-foreground hover:text-background"
        onClick={handleLogout}
      >
        Keluar
      </Button>
    </nav>
  )
}
