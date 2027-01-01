import appleIcon from "../assets/svg/apple-fill.svg";
import webIcon from "../assets/svg/window-fill.svg";

const AppTitle = ({
  img,
  alt,
  name,
  link,
  showLink = true,
  buttonText,
  IsWeb,
}: {
  img: string;
  alt: string;
  name: string;
  link: string;
  showLink?: boolean;
  buttonText: string;
  IsWeb?: boolean;
}) => {
  return (
    <div className="sticky top-0 z-20 bg-white/70 backdrop-blur-sm border-b border-gray-100 -mx-6 px-6 md:mx-0 md:px-0 -mt-[env(safe-area-inset-top)] pt-[env(safe-area-inset-top)]">
      <div className="py-3 md:py-4 flex flex-row gap-2 items-center justify-between ">
        <div className="flex flex-row gap-2 items-center ">
          <img
            className="rounded-xl h-10 w-10 border border-gray-200"
            src={img}
            alt={alt}
          />
          <p className="text-2xl font-bold ">{name}</p>
        </div>
        {showLink ? (
          <a
            className="group relative flex flex-row items-center gap-2 overflow-hidden rounded-full bg-[#0091FE] px-5 py-1.5 text-sm text-white transition duration-200 hover:shadow-lg hover:shadow-[#0091FE]/30 active:scale-95"
            target="blank"
            href={link}
          >
            {/* light sweep on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 ease-out group-hover:left-full group-hover:opacity-100 motion-reduce:hidden"
            ></span>
            <img
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              src={IsWeb ? webIcon : appleIcon}
              alt=""
            />
            {/* label rolls up, like the stack cubes */}
            <span
              className={`block h-5 overflow-hidden whitespace-nowrap font-bold leading-5 transition-[width] duration-300 ease-out ${IsWeb ? "w-16" : "w-7 group-hover:w-18"}`}
            >
              <span className="flex flex-col items-center transition-transform duration-300 ease-out group-hover:-translate-y-5 motion-reduce:transition-none">
                <span>{buttonText}</span>
                <span aria-hidden="true">{IsWeb ? "Open" : "App Store"}</span>
              </span>
            </span>
          </a>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default AppTitle;
