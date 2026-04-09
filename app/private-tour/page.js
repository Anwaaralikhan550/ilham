import { SiteShell } from "../site-ui";

export const metadata = {
  title: "Private Tour | Ilham Creatives",
  robots: {
    follow: false,
    index: false,
    googleBot: {
      follow: false,
      index: false,
      noimageindex: true,
    },
  },
};

export default function PrivateTourPage() {
  return (
    <SiteShell currentPath="/private-tour">
      <section className="page-shell page-section">
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-black shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
          <iframe
            allowFullScreen
            className="h-[78vh] min-h-[600px] w-full"
            loading="eager"
            src="https://virtulee.com/tour/xTpwTC1jtEutls5xWO6t"
            style={{ border: 0, borderRadius: 12 }}
            title="Virtulee Interactive Tour"
          />
        </div>
      </section>
    </SiteShell>
  );
}
