import Mark from "@/components/Mark";

export default function Footer() {
  return (
    <footer className="foot" data-where="Colophon">
      <div className="wrap wrap--rail">
        <div className="foot-in">
          <div className="foot-mark">
            <Mark
              name="hor"
              ext="webp"
              widths={[240, 480]}
              ratio={[880, 380]}
              alt="House of Rivaem"
              sizes="(max-width: 880px) 40vw, 200px"
            />
            <p className="copy">
              The garment manufacturing and product development unit of Rivaem.
              A drawing goes in. A finished run comes out.
            </p>
          </div>

          <div className="foot-cols">
            <div className="foot-col">
              <p className="tag foot-k">The floor</p>
              <a className="foot-v u" href="#floor">
                All eight stations
              </a>
              <a className="foot-v u" href="#join">
                How a garment closes
              </a>
              <a className="foot-v u" href="#spec">
                Spec a job
              </a>
            </div>

            <div className="foot-col">
              <p className="tag foot-k">Work here</p>
              <a className="foot-v u" href="#benches">
                The benches
              </a>
              {/* <wbr> only offers a break; the address still copies whole. */}
              <a className="foot-v u" href="mailto:make@houseofrivaem.example">
                make@<wbr />houseofrivaem.example
              </a>
              <span className="foot-v">Address and direct line to follow</span>
            </div>

            <div className="foot-col">
              <p className="tag foot-k">Part of</p>
              <a className="foot-parent" href="https://rivaem.com" rel="noreferrer">
                <Mark
                  name="rivaem"
                  ext="avif"
                  widths={[200, 400]}
                  ratio={[200, 200]}
                  alt=""
                  sizes="30px"
                />
                Rivaem
              </a>
              <span className="foot-v">Lot 02 of the group</span>
            </div>
          </div>
        </div>

        <div className="foot-end">
          {/* This is a static export, so the year is read at build time, not in
              the browser: it is the year of the last deploy. That is deliberate
              — it costs no client JS and it refreshes on every redeploy. */}
          <p className="tag tag--dim">
            &copy; {new Date().getFullYear()} Rivaem Technologies Pvt. Ltd.
          </p>
          <p className="tag tag--dim">House of Rivaem &mdash; HOR</p>
        </div>
      </div>
    </footer>
  );
}
