import movaweb from "../assets/imgs/mova/macbook-mova-2.png";
import movaIcon from "../assets/imgs/mova/mova-logo.png";
import movamob1 from "../assets/imgs/mova/mova-app-home.png";
import movamob2 from "../assets/imgs/mova/mova-app-workout.png";
import movamob3 from "../assets/imgs/mova/mova-app-profile.png";
import AppTitle from "../components/appTitle";
import Landers from "../components/Landers";
import MockupGroup from "../components/MockupGroup";
import LinkBackHome from "../components/LinkBackHome";
import LinkCase from "../components/linkCase";
import Stats from "../components/Stats";

export default function Mova() {
  return (
    <div className="flex flex-col items-center gap-20 px-6 md:px-16 lg:px-32 xl:px-64 max-w-6xl mx-auto bg-white pt-[env(safe-area-inset-top)] pb-10">
      <section className="flex flex-col gap-4">
        <AppTitle
          img={movaIcon}
          alt="Mova icon"
          name={"Mova IA"}
          link={
            "https://apps.apple.com/es/app/mova-treino-e-evolu%C3%A7%C3%A3o/id6775570877?l=en-GB"
          }
          buttonText={"Get"}
        />
        <p className="text-gray-400 text-xs font-mono">2026 - now</p>
        <Landers />
        <div className="flex flex-col gap-4 font-sans text-gray-800 font-normal text-lg md:text-2xl leading-8 md:leading-10 not-italic">
          <h2 className="font-bold text-2xl md:text-3xl">Context</h2>
          <p>
            Mova IA is an AI fitness app that builds your training plan from
            your goals, restrictions and equipment, using a curated exercise
            library. Body photos add an extra layer. I am
            a co-founder and work across the whole product with my
            partners.
          </p>
          <Stats
            items={[
              { value: "3,800+", label: "downloads" },
              { value: "328", label: "paying subscribers" },
              { value: "17x", label: "faster home screen query" },
            ]}
            note="Launched on November 13, 2026. Numbers as of January 1, 2027."
          />
          <MockupGroup img1={movamob1} img2={movamob2} img3={movamob3} />
          <h2 className="font-bold pt-10 text-2xl md:text-3xl">The pivot</h2>
          <p>
            Mova started as a B2B2C platform for personal trainers
            and their students. Selling the tool to trainers made
            sense on paper, but asking them to change how they
            already work was too much friction, and many were on
            annual plans elsewhere. In six months, none paid.
          </p>
          <p>
            Before rebuilding anything, I suggested testing demand
            with ads for products Mova could become. The body scan
            drew the most interest, so we moved to a
            direct-to-consumer subscription app.
          </p>
          <img
            className="w-full h-auto"
            src={movaweb}
            alt="Mova web dashboard for personal trainers"
          />
          <p className="text-gray-400 text-sm">
            The first version: a web dashboard for personal trainers.
          </p>
          <h2 className="font-bold pt-10 text-2xl md:text-3xl">What I work on</h2>
          <ul className="list-disc pl-6">
            <li>Supabase schema, migrations and row level security</li>
            <li>React Native and Expo app, and Next.js on the web</li>
            <li>Infrastructure and API decisions</li>
            <li>iOS and Android builds</li>
            <li>Metrics dashboard to understand how the product is used</li>
          </ul>
          <h2 className="font-bold pt-10 text-2xl md:text-3xl">Product decisions</h2>
          <ul className="list-disc pl-6">
            <li>The plan comes from the onboarding answers. Photos are a complement.</li>
            <li>The scanner starts simple: you upload photos from your gallery, and it does not claim exact body measurements.</li>
            <li>The plan has no fixed training days: you train when you can.</li>
            <li>The cancellation flow is there to keep users, or at least to learn why they leave.</li>
          </ul>
          <h2 className="font-bold pt-10 text-2xl md:text-3xl">A faster database</h2>
          <p>
            After the pivot, the access rules from the trainer model
            were still running on every read. I suspected they were
            slowing us down. We measured as a real user, saved a
            rollback and cleaned them up in production, with no new
            app release.
          </p>
          <Stats
            items={[
              { value: "83 → 27", label: "access rules" },
              { value: "67 → 9", label: "subqueries" },
              { value: "34 → 2 ms", label: "home screen query" },
            ]}
            note="Database time for the home screen query, measured on December 14, 2026."
          />
          <h2 className="font-bold pt-10 text-2xl md:text-3xl">Challenges</h2>
          <ul className="list-disc pl-6">
            <li>App Store rejections about paid content and Sign in with Apple</li>
            <li>Access rules and data integrity bugs in the database</li>
          </ul>
          <LinkCase title={"Go to mova web"} link={"https://movaclub.app/"} />
        </div>
        <LinkBackHome link="/" />
      </section>
    </div>
  );
}
