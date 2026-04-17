import Banner from "@/components/Homepage/Banner";
import Friends from "@/app/Friends";


export default function Home() {
  return (
    <div className="w-full md:w-9/12 mx-auto">
     <Banner/>
     <Friends></Friends>
    </div>
  );
}