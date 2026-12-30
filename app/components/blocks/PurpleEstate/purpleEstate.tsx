import React from "react";

const PurpleEstate: React.FC = () => {
  return (
    <section
      aria-labelledby="purple-estate-title"
      className="bg-paper py-14 lg:py-24"
    >
      <div className="site-container">
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold text-primary">
              Our own product
            </p>
            <h2
              id="purple-estate-title"
              className="mb-4 text-balance text-3xl font-bold leading-tight tracking-tight text-primary lg:text-4xl"
            >
              We built purple.estate
            </h2>
            <p className="mb-4 max-w-[65ch] text-lg leading-relaxed text-slate-700">
              purple.estate is estate management software for Nigerian estates.
              Residents pay their service charge and get their gate code on
              their phones. The committee sees who has paid, and residents see
              what the estate spends.
            </p>
            <p className="mb-8 max-w-[65ch] leading-relaxed text-slate-700">
              On an estate committee? Try the free{" "}
              <a
                href="https://purple.estate/service-charge-calculator"
                className="font-bold text-primary underline underline-offset-4"
              >
                service charge calculator
              </a>
              .
            </p>
            <a href="https://purple.estate/" className="site-action">
              Visit purple.estate
            </a>
          </div>
          <div className="flex h-80 justify-center overflow-hidden rounded-2xl bg-[#5b2d9a] px-6 pt-10 sm:h-[26rem] sm:pt-12">
            <img
              src="/images/products/purple-estate-app.webp"
              alt="The purple.estate app on a resident's phone, with the service charge to pay and a button to show the gate code"
              width={780}
              height={1056}
              loading="lazy"
              className="h-auto w-full max-w-[18rem] self-start rounded-t-3xl sm:max-w-xs"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurpleEstate;
