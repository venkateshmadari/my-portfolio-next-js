import Image from "next/image";
import LetsTalk from "./LetsTalk";
import LocationTime from "./LocationTime";
import Section from "./Section";
export default function Closing() {
  return (
    <div className="mx-auto w-full min-w-0 max-w-[720px] overflow-x-clip border-x border-white/10">
      <Section title="Scrolled Too Far" right={null}>
        <p className="pb-4 pt-8 text-center md:text-base text-sm font-medium leading-relaxed text-neutral-300">
          {/* If you've read this far, you might be interested in collaborating or
          building something great. */}
          Have an Idea? Let’s Turn It Into Something Real.
        </p>
        <div className="flex justify-center pb-10">
          <LetsTalk />
        </div>
      </Section>
      <footer className="border-b border-white/10 pt-5 text-center text-xs font-medium leading-relaxed">
        <div className="relative w-full">
          <Image
            className="block h-auto w-full object-contain"
            src="/footer-image.png"
            alt="Venkatesh Madari Logo"
            width={720}
            height={300}
            priority
          />

          <div className="absolute left-1/2 top-0 w-full -translate-x-1/2 pt-4">
            <p>
              Designed & Developed by{" "}
              <b className="text-white">Venkatesh Madari</b>
            </p>
            <p className="mt-1 text-xs text-neutral-400">
              © 2026 All rights reserved.
            </p>
            <LocationTime />
          </div>
        </div>
      </footer>
    </div>
  );
}
