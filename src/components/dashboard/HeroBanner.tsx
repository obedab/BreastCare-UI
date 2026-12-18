import heroImage from '../../assets/hero.webp'

export function HeroBanner() {
  return (
    <section className="relative flex min-h-56 items-center overflow-hidden bg-linear-to-r from-[#dbddfd] to-[#dfe8fb] sm:min-h-67.5 dark:from-[#151b40] dark:to-[#0f1633]">
      {/* The photo fades into the background on its left side (mask) */}
      <img
        src={heroImage}
        alt="Doctor holding a pink breast cancer awareness ribbon"
        className="absolute inset-y-0 right-0 h-full w-3/5 mask-l-from-65% object-cover object-right opacity-25 md:opacity-100 dark:opacity-20 md:dark:opacity-70"
      />

      <div className="relative px-4 py-8 sm:px-6 lg:pl-10">
        <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl xl:text-[62px]">
          Early Detection
          <span className="block bg-linear-to-r from-[#3f35cc] to-[#3a2fbd] bg-clip-text pb-1.5 text-transparent dark:from-indigo-300 dark:to-violet-300">
            Saves Lives
          </span>
        </h1>
        <p className="mt-2 max-w-125 text-base leading-6.5 font-medium text-[#22285c] md:max-w-[46%] lg:text-lg xl:max-w-125 dark:text-indigo-100">
          Analyze cell measurements from FNA samples and get an instant benign or malignant
          assessment to support your diagnosis.
        </p>
      </div>
    </section>
  )
}
