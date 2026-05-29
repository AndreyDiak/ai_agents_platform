import { Agents } from "./_agents";
import { Meeting } from "./_meeting";

export default function OverviewPage() {
  return (
    <main>
      <Meeting />
      <Agents />
    </main>
  );
}
