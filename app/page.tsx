import InfiniteMenu from "../components/InfiniteMenu";
import { items } from "../constants/items";

export default function Home() {
  return (
    <div
      style={{
        width: "100%",
        height: "100dvh",
        position: "relative",
        overflow: "hidden",
        background: "#000",
      }}
    >
      <InfiniteMenu
        items={items}
        count={160}
        tileSize={0.63}
        roundness={0.2}
        zoom={1.65}
        pullBack={1}
        stretch={0.6}
        inertia={0.6}
        autoplay={3}
        grayscale
        dim={0.5}
        intro
        showInfo
        theme="dark"
        accentColor="#ffffff"
      />
    </div>
  );
}
