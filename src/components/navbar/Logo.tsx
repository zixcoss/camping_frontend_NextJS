import Link from 'next/link'
import { Button } from "../ui/button";

const Logo = () => {
  return (
    <Button asChild>
      <Link href={"/camp"}>Logo</Link>
    </Button>
  );
};
export default Logo;
