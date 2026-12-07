import { HERO_BACKGROUND_URL } from '../data/projects';

export function BackgroundBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Pro cycling photograph framed on the cyclist & alpine mountain road, masking upper sky wordmark */}
      <div
        className="
          absolute inset-0
          [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_24%,rgba(0,0,0,0.95)_52%,rgba(0,0,0,0.75)_100%)]
          [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_24%,rgba(0,0,0,0.95)_52%,rgba(0,0,0,0.75)_100%)]
        "
      >
        <img
          src={HERO_BACKGROUND_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="
            h-full w-full object-cover object-[50%_88%]
            scale-[1.45] origin-[50%_88%] translate-y-[4%]
            opacity-55 transition-opacity duration-300
            md:translate-x-[12%] md:scale-[1.38] md:origin-[55%_86%]
            dark:opacity-45
          "
        />
      </div>

      {/* Light theme atmospheric scrim: crisp cool frosted wash with no harsh edges */}
      <div
        className="
          absolute inset-0 transition-opacity duration-300 dark:opacity-0
          bg-[radial-gradient(ellipse_at_78%_48%,rgba(238,242,247,0.42)_0%,rgba(238,242,247,0.88)_60%,rgba(238,242,247,0.98)_100%)]
        "
      />
      <div
        className="
          absolute inset-0 transition-opacity duration-300 dark:opacity-0
          bg-gradient-to-r from-[#eef2f7]/95 via-[#eef2f7]/72 to-[#eef2f7]/38
        "
      />
      <div
        className="
          absolute inset-0 transition-opacity duration-300 dark:opacity-0
          bg-gradient-to-b from-[#eef2f7]/96 via-transparent to-[#eef2f7]/95
        "
      />

      {/* Dark theme atmospheric scrim: deep navy/graphite smooth vignette */}
      <div
        className="
          absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100
          bg-[radial-gradient(ellipse_at_76%_46%,rgba(10,16,30,0.18)_0%,rgba(7,11,20,0.82)_60%,rgba(7,11,20,0.97)_100%)]
        "
      />
      <div
        className="
          absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100
          bg-gradient-to-r from-[#070b14]/94 via-[#070b14]/68 to-[#070b14]/25
        "
      />
      <div
        className="
          absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100
          bg-gradient-to-b from-[#070b14]/88 via-transparent to-[#070b14]/96
        "
      />
    </div>
  );
}
