import GradientText from "../GradientText/GradientText";
import Logo from "../Icons/Logo";
import LinkItem from "./LinkItem";

export default function Footer() {
  return (
    <footer className="w-full flex flex-col gap-2 pb-4">
      <div className="flex items-center justify-center gap-4">
        <Logo />
        <GradientText
          as="span"
          className="font-bold text-[32px] md:text-[36px]"
        >
          All In Hype
        </GradientText>
      </div>
      <nav className="container mx-auto px-4">
        <ul className="flex items-center justify-center gap-4 lg:gap-8">
          <li>
            <LinkItem href="#home" label="Home" />
          </li>
          <li>
            <LinkItem href="#features" label="Features" />
          </li>
          <li>
            <LinkItem href="#rewards" label="Rewards" />
          </li>
          <li>
            <LinkItem href="#socials" label="Socials" />
          </li>
          <li>
            <LinkItem href="#links" label="Links" />
          </li>
        </ul>
      </nav>
    </footer>
  );
}
