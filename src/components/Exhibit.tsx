import type { ReactNode } from 'react';

const N = ({ children }: { children: ReactNode }) => <b className="n">{children}</b>;
const Ar = ({ children = '→' }: { children?: ReactNode }) => <i className="ar">{children}</i>;

/** Exhibits do exame de prática redesenhados em HTML (textos em inglês, como no original). */
const EXHIBITS: Record<string, ReactNode> = {
  P8: (
    <>
      <div className="dg">
        <span className="nd cl">Public Internet</span>
        <Ar />
        <span className="nd">API Application</span>
        <Ar />
        <span className="nd">
          Back end Application <span className="nd pk">Custom Connector</span>
        </span>
      </div>
      <p className="note">Options A–D in the original are diagrams; their deployment steps are written out in the answers.</p>
    </>
  ),
  P12: (
    <>
      <div className="zg">
        <span className="cap">Mule runtime (customer-hosted)</span>
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className="nd">
            Mule app {i}
          </span>
        ))}
      </div>
      <p className="note">Each app exposes an HTTPS endpoint with the same port and certificate configured.</p>
      <div className="dg">
        <span className="nd q dash">HTTP Listener config: how to package?</span>
        <Ar />
        <span className="nd q dash">Server-side certificate: how to package or store?</span>
      </div>
    </>
  ),
  P17: (
    <div className="vf">
      <span className="nd">Web Browser</span>
      <div className="ed">
        <N>1</N>Send Order Request from simple HTML form
      </div>
      <span className="nd">Web Experience API</span>
      <div className="ed">
        <N>2</N>Send Order Request
      </div>
      <span className="nd">Order Processing API</span>
      <div className="br">
        <div>
          <div className="ed">
            <N>3</N>Get Order item amounts to calculate order total
          </div>
          <span className="nd">Order Item System API</span>
        </div>
        <div>
          <div className="ed">
            <N>4</N>Submit payment info charging order total to credit card
          </div>
          <span className="nd">Payment System API</span>
        </div>
        <div>
          <div className="ed">
            <N>5</N>Once payment successfully applied, send Order Request to apply to customer&apos;s account
          </div>
          <span className="nd">Order System API</span>
          <div className="ed" />
          <span className="nd">Utility Administration System</span>
        </div>
      </div>
    </div>
  ),
  P33: (
    <>
      <div className="zg">
        <span className="cap">retrieveFile</span>
        <span className="nd">
          SFTP · On New or Updated File<small>Retrieve CSV from remote server</small>
        </span>
        <Ar />
        <span className="nd dash">
          For Each{' '}
          <span className="nd">
            VM Publish<small>Persistent VM queue</small>
          </span>
        </span>
      </div>
      <div className="zg" style={{ marginTop: 10 }}>
        <span className="cap">processCustomerRecord</span>
        <span className="nd">
          VM Listener<small>Persistent VM queue</small>
        </span>
        <Ar />
        <span className="nd">
          Set Payload<small>Further processing…</small>
        </span>
        <Ar />
        <span className="nd">
          HTTP Request<small>POST /API endpoint</small>
        </span>
      </div>
    </>
  ),
  P34: (
    <div className="rm">
      <b>● test-my</b>
      <div className="note">App url: test-my.us-e2.cloudhub.io · Runtime tab</div>
      <div className="rmg">
        <div>
          <small>Runtime version</small>
          <b>4.4.0</b>
        </div>
        <div>
          <small>Worker size</small>
          <b>0.1 vCores</b>
        </div>
        <div>
          <small>Workers</small>
          <b>1</b>
        </div>
      </div>
      <p className="note">Your current subscription allows only one worker per application</p>
      <ul className="ck">
        <li className="on">Automatically restart application when not responding</li>
        <li>Persistent queues</li>
        <li className="dis">Encrypt persistent queues</li>
        <li className="on">Use Object Store v2</li>
        <li className="on">Enable Monitoring and Visualizer</li>
      </ul>
    </div>
  ),
  P37: (
    <>
      <div className="dg">
        <span className="nd cl">JMS queue</span>
        <Ar />
        <span className="nd dash">Listen for JMS messages</span>
        <Ar />
        <span className="nd">
          <N>1</N>Receive and extract correlationID
        </span>
        <Ar />
        <span className="nd">
          <N>2</N>Invoke SOAP service with correlationID
        </span>
        <Ar />
        <span className="nd">
          <N>3</N>Extract correlationID from response
        </span>
        <Ar />
        <span className="nd">
          <N>4</N>Compare and validate correlationID
        </span>
        <Ar />
        <span className="nd">
          <N>5</N>Publish message with correlationID
        </span>
        <Ar />
        <span className="nd cl">JMS queue</span>
      </div>
      <div className="dg">
        <span className="nd q dash">Correlation ID state management strategy (steps 1 and 3): ???</span>
        <span className="nd">SOAP service (step 2)</span>
      </div>
    </>
  ),
  P57: (
    <>
      <div className="dg">
        <div className="zg">
          <span className="cap">External</span>
          <span className="nd">Shopper</span>
        </div>
        <Ar />
        <div className="zg">
          <span className="cap">J2EE Server</span>
          <span className="nd">
            WebStore back end<small>per checkout instance</small>
          </span>
        </div>
        <Ar />
        <div className="zg">
          <span className="cap">Customer-hosted Mule runtime</span>
          <span className="nd">Experience API</span>
          <Ar>HTTPS POST →</Ar>
          <span className="nd">Process API</span>
        </div>
      </div>
      <div className="dg">
        <span className="nd q dash">correlationID strategy: ???</span>
      </div>
    </>
  ),
};

export default function Exhibit({ id }: { id?: string }) {
  if (!id || !EXHIBITS[id]) return null;
  return (
    <figure className="exh" lang="en">
      <figcaption>Exhibit</figcaption>
      {EXHIBITS[id]}
    </figure>
  );
}
