import Banner from "@/components/Home/banner";
import PopularCategories from "@/components/Home/popularCategories";
import FeaturedEquipment from "@/components/Home/featuredEquipment";
import CustomerReviews from "@/components/Home/customerReviews";
import WhyChooseUs from "@/components/Home/whyChooseUs";


export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <FeaturedEquipment />
      <PopularCategories />
      <WhyChooseUs></WhyChooseUs>
      <CustomerReviews></CustomerReviews>
    </div>
  );
}
