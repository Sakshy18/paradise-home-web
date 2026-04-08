import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <PageHero title="Privacy Policy" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />

        <section className="bg-white px-4 pb-20 sm:px-6 lg:px-[100px]">
          <div className="mx-auto w-full max-w-[1240px] space-y-10">
            <article className="space-y-1">
              <h2 className="text-[30px] font-bold leading-[1.2] text-paradise-dark">
                The standard Lorem Ipsum passage, used since the 1500s
              </h2>
              <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                &quot;Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
                ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum.&quot;
              </p>
            </article>

            <article className="space-y-1">
              <h2 className="text-[30px] font-bold leading-[1.2] text-paradise-dark">
                Section 1.10.32 of &quot;de Finibus Bonorum et Malorum&quot;, written by Cicero in 45 BC
              </h2>
              <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                &quot;Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam
                rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
                explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur
                magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia
                dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et
                dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam
                corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure
                reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum
                fugiat quo voluptas nulla pariatur?&quot;
              </p>
            </article>

            <article className="space-y-1">
              <h2 className="text-[30px] font-bold leading-[1.2] text-paradise-dark">1914 translation by H. Rackham</h2>
              <p className="text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
                &quot;But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and
                I will give you a complete account of the system, and expound the actual teachings of the great explorer of
                the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself,
                because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter
                consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain
                pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can
                procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical
                exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses
                to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant
                pleasure?&quot;
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
