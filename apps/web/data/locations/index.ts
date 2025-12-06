import ap from "./india/andhra-pradesh.json" assert { type: "json" };
import arunachal from "./india/arunachal-pradesh.json" assert { type: "json" };
import assam from "./india/assam.json" assert { type: "json" };
import bihar from "./india/bihar.json" assert { type: "json" };
import chhattisgarh from "./india/chhattisgarh.json" assert { type: "json" };
import goa from "./india/goa.json" assert { type: "json" };
import gujarat from "./india/gujarat.json" assert { type: "json" };
import haryana from "./india/haryana.json" assert { type: "json" };
import hp from "./india/himachal-pradesh.json" assert { type: "json" };
import jharkhand from "./india/jharkhand.json" assert { type: "json" };
import karnataka from "./india/karnataka.json" assert { type: "json" };
import kerala from "./india/kerala.json" assert { type: "json" };
import mp from "./india/madhya-pradesh.json" assert { type: "json" };
import maharashtra from "./india/maharashtra.json" assert { type: "json" };
import manipur from "./india/manipur.json" assert { type: "json" };
import meghalaya from "./india/meghalaya.json" assert { type: "json" };
import mizoram from "./india/mizoram.json" assert { type: "json" };
import nagaland from "./india/nagaland.json" assert { type: "json" };
import odisha from "./india/odisha.json" assert { type: "json" };
import punjab from "./india/punjab.json" assert { type: "json" };
import rajasthan from "./india/rajasthan.json" assert { type: "json" };
import sikkim from "./india/sikkim.json" assert { type: "json" };
import tamilnadu from "./india/tamil-nadu.json" assert { type: "json" };
import telangana from "./india/telangana.json" assert { type: "json" };
import tripura from "./india/tripura.json" assert { type: "json" };
import up from "./india/uttar-pradesh.json" assert { type: "json" };
import uttarakhand from "./india/uttarakhand.json" assert { type: "json" };
import wb from "./india/west-bengal.json" assert { type: "json" };
import andaman from "./india/andaman-nicobar-islands.json" assert { type: "json" };
import chandigarh from "./india/chandigarh.json" assert { type: "json" };
import dnhdd from "./india/dadra-nagar-haveli-daman-diu.json" assert { type: "json" };
import delhi from "./india/delhi-nct.json" assert { type: "json" };
import jnk from "./india/jammu-kashmir.json" assert { type: "json" };
import ladakh from "./india/ladakh.json" assert { type: "json" };
import lakshadweep from "./india/lakshadweep.json" assert { type: "json" };
import puducherry from "./india/puducherry.json" assert { type: "json" };

function uniq<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

export const locations = {
  India: {
    [ap.state]: uniq(ap.cities).sort(),
    [arunachal.state]: uniq(arunachal.cities).sort(),
    [assam.state]: uniq(assam.cities).sort(),
    [bihar.state]: uniq(bihar.cities).sort(),
    [chhattisgarh.state]: uniq(chhattisgarh.cities).sort(),
    [goa.state]: uniq(goa.cities).sort(),
    [gujarat.state]: uniq(gujarat.cities).sort(),
    [haryana.state]: uniq(haryana.cities).sort(),
    [hp.state]: uniq(hp.cities).sort(),
    [jharkhand.state]: uniq(jharkhand.cities).sort(),
    [karnataka.state]: uniq(karnataka.cities).sort(),
    [kerala.state]: uniq(kerala.cities).sort(),
    [mp.state]: uniq(mp.cities).sort(),
    [maharashtra.state]: uniq(maharashtra.cities).sort(),
    [manipur.state]: uniq(manipur.cities).sort(),
    [meghalaya.state]: uniq(meghalaya.cities).sort(),
    [mizoram.state]: uniq(mizoram.cities).sort(),
    [nagaland.state]: uniq(nagaland.cities).sort(),
    [odisha.state]: uniq(odisha.cities).sort(),
    [punjab.state]: uniq(punjab.cities).sort(),
    [rajasthan.state]: uniq(rajasthan.cities).sort(),
    [sikkim.state]: uniq(sikkim.cities).sort(),
    [tamilnadu.state]: uniq(tamilnadu.cities).sort(),
    [telangana.state]: uniq(telangana.cities).sort(),
    [tripura.state]: uniq(tripura.cities).sort(),
    [up.state]: uniq(up.cities).sort(),
    [uttarakhand.state]: uniq(uttarakhand.cities).sort(),
    [wb.state]: uniq(wb.cities).sort(),
    [andaman.state]: uniq(andaman.cities).sort(),
    [chandigarh.state]: uniq(chandigarh.cities).sort(),
    [dnhdd.state]: uniq(dnhdd.cities).sort(),
    [delhi.state]: uniq(delhi.cities).sort(),
    [jnk.state]: uniq(jnk.cities).sort(),
    [ladakh.state]: uniq(ladakh.cities).sort(),
    [lakshadweep.state]: uniq(lakshadweep.cities).sort(),
    [puducherry.state]: uniq(puducherry.cities).sort()
  }
} as const;

