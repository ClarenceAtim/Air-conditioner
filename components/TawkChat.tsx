/**
 * tawk.to live chat — Eurocooling property.
 *
 * Loads the official tawk.to widget (free plan, pings on visitor arrival).
 * Rendered just before </body> via the root layout; the loader itself is
 * async, so it stays off the critical path.
 */
const TAWK_LOADER = `var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6afb31f06e876a3cc05f8eea/1k7ijm4nd';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();`;

export default function TawkChat() {
  return (
    <script
      type="text/javascript"
      dangerouslySetInnerHTML={{ __html: TAWK_LOADER }}
    />
  );
}
