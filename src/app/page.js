import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureProducts from "./components/FeatureProducts";
import Footer from "./components/Footer";

export default function Home() {
    return (
        <div className="">
          <Hero/>
          <FeatureProducts />
        </div>
    );
}
