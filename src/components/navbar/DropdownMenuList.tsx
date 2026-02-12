import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TextAlignStart } from "lucide-react";
import { Button } from "../ui/button";
import { privateLinks, publicLinks } from "@/utils/links";
import Link from "next/link";
import UserIcon from "./UserIcon";

const DropdownMenuList = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"outline"}>
          <TextAlignStart />
          <UserIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Menu</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {publicLinks.map((link) => (
          <Link href={link.url} key={link.title}>
            <DropdownMenuItem className="cursor-pointer">
              {link.title}
            </DropdownMenuItem>
          </Link>
        ))}
        <DropdownMenuSeparator />
        {/* <SignedOut>
          <DropdownMenuItem>
            <SignInButton mode="modal">
              <button className="cursor-pointer">Login</button>
            </SignInButton>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SignUpButton mode="modal">
              <button className="cursor-pointer">Register</button>
            </SignUpButton>
          </DropdownMenuItem>
        </SignedOut> */}
        {/* <SignedIn>
          {privateLinks.map((link) => (
            <DropdownMenuItem key={link.title}>
              <Link href={link.url}>{link.title}</Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <SignOutLink />
          </DropdownMenuItem>
        </SignedIn> */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
export default DropdownMenuList;
