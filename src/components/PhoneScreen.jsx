import Icon from './Icon.jsx';

// Renders the dynamic screen shown inside the phone mockup for each showcase step.
export default function PhoneScreen({ screen }) {
  switch (screen) {
    case 'invoice':
      return (
        <div className="pscreen" key="invoice">
          <div className="pscreen__top">
            <b>New Invoice</b>
            <span className="pill">GST ✓</span>
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava">
                <Icon name="invoice" size={16} />
              </span>
              <div>
                <div className="t">Basmati Rice 5kg</div>
                <div className="s">HSN 1006 · 5% GST</div>
              </div>
            </div>
            <span className="amt">₹560</span>
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava">
                <Icon name="invoice" size={16} />
              </span>
              <div>
                <div className="t">Sunflower Oil 1L</div>
                <div className="s">HSN 1512 · 5% GST</div>
              </div>
            </div>
            <span className="amt">₹185</span>
          </div>
          <div className="pscreen__card">
            <div className="k">Invoice Total (incl. GST)</div>
            <div className="v">₹782.50</div>
            <div className="sub">CGST ₹18.75 · SGST ₹18.75</div>
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava g">
                <Icon name="check" size={16} strokeWidth={2.5} />
              </span>
              <div className="t">Print &amp; share on WhatsApp</div>
            </div>
            <Icon name="arrow" size={16} />
          </div>
        </div>
      );

    case 'labels':
      return (
        <div className="pscreen" key="labels">
          <div className="pscreen__top">
            <b>Stock &amp; Labels</b>
            <span className="pill">Live</span>
          </div>
          <div className="pscreen__card">
            <div className="k">Inventory Value</div>
            <div className="v">₹12.4L</div>
            <div className="sub">1,482 items · 7 low-stock alerts</div>
          </div>
          <div className="plabel">
            <div className="code">
              {Array.from({ length: 14 }).map((_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="nm">BASMATI RICE 5KG</div>
            <div className="pr">MRP ₹620 · 50×25mm</div>
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava">
                <Icon name="label" size={16} />
              </span>
              <div className="t">Print thermal label</div>
            </div>
            <span className="pill">3"</span>
          </div>
        </div>
      );

    case 'whatsapp':
      return (
        <div className="pscreen" key="whatsapp">
          <div className="pscreen__top">
            <b>WhatsApp Reach</b>
            <span className="pill">Sent 2.1k</span>
          </div>
          <div className="wa">
            <div className="wa__bubble out">
              🎉 Diwali Sale is live! Flat 25% off storewide. Visit us today.
            </div>
            <div className="wa__bubble in">Great! Do you have the 5kg rice pack?</div>
            <div className="wa__bubble out">
              Yes 😊 In stock at ₹560. Here's your digital invoice 🧾
            </div>
            <div className="wa__bubble in">Perfect, thank you!</div>
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava g">
                <Icon name="whatsapp" size={16} />
              </span>
              <div className="t">Broadcast offer</div>
            </div>
            <Icon name="arrow" size={16} />
          </div>
        </div>
      );

    case 'reports':
      return (
        <div className="pscreen" key="reports">
          <div className="pscreen__top">
            <b>Daily Report</b>
            <span className="pill">10 Nov</span>
          </div>
          <div className="pscreen__card">
            <div className="k">Net Profit Today</div>
            <div className="v">₹18,940</div>
            <div className="sub">▲ 14% vs yesterday</div>
          </div>
          <div className="pbars">
            <i style={{ height: '45%' }} />
            <i style={{ height: '70%' }} />
            <i style={{ height: '52%' }} />
            <i className="hi" style={{ height: '92%' }} />
            <i style={{ height: '63%' }} />
            <i style={{ height: '80%' }} />
            <i className="hi" style={{ height: '100%' }} />
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava">
                <Icon name="chart" size={16} />
              </span>
              <div>
                <div className="t">Top item: Rice 5kg</div>
                <div className="s">64 units sold</div>
              </div>
            </div>
            <span className="amt">₹35.8k</span>
          </div>
        </div>
      );

    case 'barcode':
      return (
        <div className="pscreen" key="barcode">
          <div className="pscreen__top">
            <b>Bulk Barcodes</b>
            <span className="pill">4-up</span>
          </div>
          <div className="pgrid">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div className="plabel" key={idx}>
                <div className="code">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <i key={i} />
                  ))}
                </div>
                <div className="nm">ITEM {idx + 1}</div>
                <div className="pr">₹{(idx + 1) * 99}</div>
              </div>
            ))}
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava g">
                <Icon name="check" size={16} strokeWidth={2.5} />
              </span>
              <div className="t">2,000 generated · no A4 bug</div>
            </div>
          </div>
        </div>
      );

    case 'security':
      return (
        <div className="pscreen" key="security">
          <div className="pscreen__top">
            <b>Secure Access</b>
            <span className="pill">Synced</span>
          </div>
          <div className="lock">
            <div className="ring">
              <Icon name="shield" size={32} />
            </div>
            <b>Encrypted &amp; Backed Up</b>
            <p>Role-based logins across every counter &amp; device</p>
            <div className="chips">
              <span>Admin</span>
              <span>Manager</span>
              <span>Cashier</span>
            </div>
          </div>
          <div className="prow">
            <div className="l">
              <span className="ava g">
                <Icon name="check" size={16} strokeWidth={2.5} />
              </span>
              <div className="t">Auto backup · 02:00 AM</div>
            </div>
            <Icon name="users" size={16} />
          </div>
        </div>
      );

    default:
      return null;
  }
}
