import mimoIcon from "../assets/svg/mimo-icon.svg";
import lumioIcon from "../assets/svg/lumio-icon.svg";
import movaIcon from "../assets/imgs/mova/mova-logo.png";
import spinupIcon from "../assets/svg/spinup-logo.png";
import alex from "../assets/imgs/landers/alex.png";
import avatar from "../assets/imgs/perfilImgCv.jpeg";
import tsIcon from "../assets/svg/stacks/typescript.svg";
import playwright from "../assets/svg/stacks/playwright.svg";
import reactIcon from "../assets/svg/stacks/react.svg";
import nextIcon from "../assets/svg/stacks/nextjs.svg";
import tailwindIcon from "../assets/svg/stacks/tailwindcss.svg";
import supabaseIcon from "../assets/svg/stacks/supabase.svg";
import expoIcon from "../assets/svg/stacks/expo.svg";
import claude from "../assets/svg/stacks/claude.svg";
import git from "../assets/svg/stacks/git-icon.svg";
import posthog from "../assets/svg/stacks/posthog.svg";
import stripe from "../assets/svg/stacks/stripe.svg";
import maestro from "../assets/svg/stacks/maestro.svg";
import revenuecat from "../assets/svg/stacks/revenuecat.svg";
import appStore from "../assets/svg/stacks/app-store.svg";
import googlePlay from "../assets/svg/stacks/google-play.svg";
import wppIcon from "../assets/svg/send-plane-fill.svg";
import mimo1 from "../assets/imgs/mimo/mimo1.png";
import mimo2 from "../assets/imgs/mimo/mimo2.png";
import mimo3 from "../assets/imgs/mimo/mimo3.png";
import mimo4 from "../assets/imgs/mimo/mimo4.png";
import mimo5 from "../assets/imgs/mimo/mimo5.png";
import mimo6 from "../assets/imgs/mimo/mimo6.png";
import lumio1 from "../assets/imgs/lumio/lumio1.png";
import lumio2 from "../assets/imgs/lumio/lumio2.png";
import lumio3 from "../assets/imgs/lumio/lumio3.png";
import lumio4 from "../assets/imgs/lumio/lumio4.png";
import lumio5 from "../assets/imgs/lumio/lumio5.png";
import lumio6 from "../assets/imgs/lumio/lumio6.png";
import movamob1 from "../assets/imgs/mova/mova-app-home.png";
import movamob2 from "../assets/imgs/mova/mova-app-workout.png";
import movamob3 from "../assets/imgs/mova/mova-app-profile.png";
import spinup1 from "../assets/imgs/spinup/spinup1.png";
import spinup2 from "../assets/imgs/spinup/spinup2.png";
import spinup3 from "../assets/imgs/spinup/spinup3.png";
import ImgCircle from "../components/imgCircle";
import StackCubes from "../components/StackCubes";
import LinkCase from "../components/linkCase";
import HoverPreview from "../components/HoverPreview";
import linkedinIcon from "../assets/svg/linkedin.svg";
import githubIcon from "../assets/svg/github.svg";
import instagramIcon from "../assets/svg/instagram.svg";
import GooMerge from "../components/GooMerge";
import Landers from "../components/Landers";
import AppTitle from "../components/appTitle";
import MockupGroup from "../components/MockupGroup";
import Stats from "../components/Stats";

// StackCubes fills 4 columns, so each line below is one row and
// each column (web, mobile, workflow, product) stays on the same cube.
const stacks = [
  { img: tsIcon, title: "TypeScript" }, { img: reactIcon, title: "React Native" }, { img: claude, title: "Claude Code" }, { img: supabaseIcon, title: "Supabase" },
  { img: reactIcon, title: "React" }, { img: expoIcon, title: "Expo" }, { img: git, title: "Git" }, { img: stripe, title: "Stripe" },
  { img: nextIcon, title: "Next.js" }, { img: appStore, title: "App Store" }, { img: playwright, title: "Playwright" }, { img: revenuecat, title: "RevenueCat" },
  { img: tailwindIcon, title: "Tailwind" }, { img: googlePlay, title: "Google Play" }, { img: maestro, title: "Maestro" }, { img: posthog, title: "PostHog" },
];

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center gap-20 px-6 md:px-16 lg:px-32 xl:px-64 max-w-6xl mx-auto bg-white ">
        {/* section 1 - apresentation */}
        <section className="flex flex-col gap-4 min-h-[88vh] pt-10 justify-center">
          <div className="flex flex-row gap-3 items-center ">
            <div className="relative">
              <ImgCircle img={avatar} alt="Avatar" size="large" />
              <div className="h-3 w-3 bg-green-500 absolute bottom-0.5 right-2 rounded-full border-2 border-white"></div>
            </div>

            <div>
              <h1 className="font-bold text-2xl md:text-3xl">
                Hey, I'm Alex. 🌱
              </h1>
              <p className="text-gray-400 text-sm pt-1 pl-0.5 font-normal">
                Madrid, Spain · Open to remote
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4 font-sans text-lg md:text-2xl leading-8 md:leading-10 text-gray-800 font-normal not-italic pb-3.5">
            <h2 className="font-bold">Product Engineer: web, mobile and AI</h2>
            <p>I build web and mobile products end to end.</p>
            <p>
              AI changed the cost of writing software, not the cost of getting
              it wrong. So I use agents for speed and stay deliberate about the
              rest: what is worth building, what it costs to run and where it
              can fail. That is how I ship today.
            </p>
          </div>
          <GooMerge
            href="mailto:alexmonteiro.dev@gmail.com"
            label="Say Hello!"
            icon={wppIcon}
          />
          {/* <GooPill
            href="mailto:alexmonteiro.dev@gmail.com"
            label="Say Hello!"
            icon={wppIcon}
          /> */}
        </section>

        <section className="flex flex-col gap-4 w-full">
          <p className="text-gray-400 text-sm font-normal">Tools & Stacks</p>
          <StackCubes items={stacks} />
        </section>

        <section className="flex flex-col gap-4 w-full">
          <HoverPreview
            icon={linkedinIcon}
            name="LinkedIn"
            handle="in/alexmonteiro-dev"
          >
            <LinkCase
              title={"Linkedin"}
              link={"https://www.linkedin.com/in/alexmonteiro-dev/"}
              text={"Check my last updates on"}
              // img={linkedinIcon}
              // bg={true}
            />
          </HoverPreview>
          <HoverPreview
            icon={githubIcon}
            name="GitHub"
            handle="@alexmonteirodev"
          >
            <LinkCase
              title={"GitHub"}
              link={"https://github.com/alexmonteirodev"}
              text={"The greener the better"}
              // img={githubIcon}
            />
          </HoverPreview>
          <HoverPreview
            icon={instagramIcon}
            name="Instagram"
            handle="@odevgringo"
          >
            <LinkCase
              title={"@odevgringo"}
              link={
                "https://www.instagram.com/odevgringo?igsh=MXNwZTh6ajBldXcxNQ%3D%3D&utm_source=qr"
              }
              text={"You can see more about me on my instagram"}
              // img={instagramIcon}
            />
          </HoverPreview>
        </section>

        {/* section 1 - Mova */}
        <section className="flex flex-col gap-4">
          <AppTitle
            img={movaIcon}
            alt="movaIcon"
            name={"Mova"}
            link={
              "https://apps.apple.com/es/app/mova-treino-e-evolu%C3%A7%C3%A3o/id6775570877?l=en-GB"
            }
            buttonText={"Get"}
          />

          <div className="flex flex-row gap-2">
            <p className="text-gray-400 text-xs font-mono">2026 -</p>
            <p className="text-green-500 text-xs font-mono">now</p>
          </div>

          <Landers />

          <div className="flex flex-col gap-4 font-sans text-gray-800 font-normal text-lg md:text-2xl leading-8 md:leading-10 not-italic">
            <p>
              Mova IA is an AI fitness app that builds your training plan from
              your goals, restrictions and equipment, using a curated exercise
              library. Body photos add an extra layer.
            </p>
            <MockupGroup img1={movamob1} img2={movamob2} img3={movamob3} />
            <Stats
              items={[
                { value: "3,800+", label: "downloads" },
                { value: "328", label: "paying subscribers" },
                { value: "17x", label: "faster home screen query" },
              ]}
              note="Launched on November 13, 2026. Numbers as of January 1, 2027."
            />

            <LinkCase link="/mova" route={true} />
          </div>
        </section>

        {/* section 2 - lumio */}
        <section className="flex flex-col gap-4">
          <AppTitle
            img={lumioIcon}
            alt="lumioIcon"
            name={"Lumio"}
            link={
              "https://apps.apple.com/us/app/lumio-bible-devotionals/id6755790168"
            }
            buttonText={"Get"}
          />
          <p className="text-gray-400 text-xs font-mono">2025</p>

          <Landers />

          <div className="flex flex-col gap-4 font-sans  text-gray-800 font-normal text-lg md:text-2xl leading-8 md:leading-10 not-italic">
            <p>
              Lumio is a daily devotional app designed to help users connect
              with God through their emotions. By selecting their current mood,
              users receive personalized Bible verses and chapters that resonate
              with how they feel, creating a bridge between emotions and faith.
            </p>
            <MockupGroup img1={lumio1} img2={lumio2} img3={lumio3} />
            {/* <img
              className="rounded-xs"
              src={lumioFirstPageApple}
              alt={"mimoImgs"}
            /> */}
            <p>
              The app also allows users to write personal reflections, track
              their devotional history, and maintain consistency through a
              weekly streak system.
            </p>
            <p>
              Lumio combines emotional UX, personalization, and engagement
              mechanics to create a meaningful and consistent spiritual
              experience.
            </p>
            <MockupGroup img1={lumio4} img2={lumio5} img3={lumio6} />
            <Stats
              items={[
                { value: "21 days", label: "from zero to the App Store" },
                { value: "2", label: "people building it" },
              ]}
              note="Built by my partner and me in our own hackathon."
            />

            {/* <img
              className="rounded-xs w-full max-w-2xl"
              src={lumioSecondPageApple}
              alt={"mimoImgs"}
            /> */}
          </div>

          {/* <LinkCase link="https://apps.apple.com/us/app/lumio-bible-devotionals/id6755790168" /> */}
        </section>

        {/* section 3 - mimo */}
        <section className="flex flex-col gap-4">
          <AppTitle
            img={mimoIcon}
            alt="mimoIcon"
            name={"Mimo"}
            link={
              "https://apps.apple.com/es/app/mimo-birthdays-wishlists/id6755482120?l=en-GB"
            }
            buttonText={"Get"}
          />

          <p className="text-gray-400 text-xs font-mono">2025</p>

          <Landers />

          <div className="flex flex-col gap-4 font-sans  text-gray-800 font-normal text-lg md:text-2xl leading-8 md:leading-10 not-italic">
            <p>
              Mimo is a social app focused on birthdays and gift planning. Users
              create personal profiles including preferences such as clothing
              size, shoe size, favorite colors, and music style making gift
              selection easier and more thoughtful.
            </p>
            <MockupGroup img1={mimo1} img2={mimo2} img3={mimo3} />
            {/* <img
              className="rounded-xs w-full max-w-2xl"
              src={mimoFirstPageApple}
              alt={"mimoImgs"}
            /> */}
            <p>
              The app includes birthday reminders to prevent missed dates and a
              post system where users can share gift ideas they would like to
              receive, similar to a social feed.
            </p>
            <p>
              Mimo blends social interaction with practical utility, improving
              the gift-giving experience through personalization and
              organization.
            </p>
            <MockupGroup img1={mimo4} img2={mimo5} img3={mimo6} />
            {/* <img
              className="rounded-xs w-full max-w-2xl"
              src={mimoSecondPageApple}
              alt={"mimoImgs"}
            /> */}
          </div>
          {/* <LinkCase /> */}
        </section>

        {/* section 4 - spinUp */}
        <section className="flex flex-col gap-4">
          <AppTitle
            img={spinupIcon}
            alt="lumioIcon"
            name={"SpinUp"}
            link={"https://gp-schedule.vercel.app"}
            buttonText={"Web App"}
            IsWeb={true}
          />
          <p className="text-gray-400 text-xs font-mono">2023 - 2024</p>

          <div className="flex flex-row gap-2">
            <ImgCircle img={alex} alt="Avatar" size="small" />
          </div>

          <div className="flex flex-col gap-4 font-sans  text-gray-800 font-normal text-lg md:text-2xl leading-8 md:leading-10 not-italic">
            <p>
              I worked at a company that operates with rotating shifts, and I
              noticed that the internal system didn’t provide a clear overview
              of employee schedules. This lack of visibility created friction in
              team organization and generated frequent complaints.
            </p>

            <p>
              Instead of treating it as just an inconvenience, I saw it as an
              operational gap with real business impact. I decided to take
              ownership of the problem and independently design and build a
              solution that could improve daily workflows.
            </p>

            <MockupGroup img1={spinup1} img2={spinup2} img3={spinup3} />
            {/* <img
              className="rounded-xs w-full max-w-2xl"
              src={spinUpImg}
              alt={"mimoImgs"}
            /> */}

            <p>
              That’s how SpinUp was born a web mobile friendly scheduling tool
              focused on clarity, speed, and usability. It allows users to
              quickly add and visualize shifts in a clean calendar interface,
              making coordination simpler and more efficient.
            </p>
          </div>
          <LinkCase link="/spinup" route={true} />
        </section>
        {/* section - how I work */}
        <section className="flex flex-col gap-4 w-full">
          <h2 className="text-2xl font-bold">How I work</h2>
          <ul className="flex flex-col gap-3 list-disc pl-5 font-sans text-gray-800 font-normal text-lg md:text-2xl leading-8 md:leading-10 not-italic">
            <li>Start from the problem and decide what is worth building.</li>
            <li>Design the data model and the user flow before the code.</li>
            <li>Build with AI agents, and review the code before it ships.</li>
            <li>
              Ship to production and the stores, then look at the metrics.
            </li>
          </ul>
        </section>

        <p className="text-gray-300 text-sm pb-5 font-normal">
          Last updated: January 1, 2027
        </p>
      </div>
    </>
  );
}
