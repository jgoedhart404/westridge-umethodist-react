import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import LiveStreamYT from "@/components/custom/liveStreamYT";
import { getDisplayName } from "next/dist/shared/lib/utils";

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['italic'],
  variable: '--font-montsettat',
});
        
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-gray-900">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start" style={{backgroundColor: '#034f14'}}>
        <div className="flex flex-row">
          <img src={'/wumcn-photos/methodistCross.png'} style={{display: "inline"}}></img>
          <h1 className="{montserrat.variable}" >
            Westridge United<br/>Methodist Church
          </h1>
        </div>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Live Stream Services</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Calendar</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Newsletter</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">Activities</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">VBS 2026</NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>More</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul>
                  <NavigationMenuLink>Photos</NavigationMenuLink>
                  <NavigationMenuLink>Staff</NavigationMenuLink>
                  <NavigationMenuLink>Contact Us</NavigationMenuLink>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <Image
          src="/wumcn-photos/stainedGlass.jpg"
          alt="Church Stained Glass"
          sizes='100vw'
          width={0}
          height={0}
          style={{width: '100%', height: 'auto'}}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <LiveStreamYT></LiveStreamYT>
        </div>
      </main>
    </div>
  );
}
