import Banner from "@/components/Home/banner";
import CustomerReviews from "@/components/Home/customerReviews";
import WhyChooseUs from "@/components/Home/whyChooseUs";


export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <WhyChooseUs></WhyChooseUs>
      <CustomerReviews></CustomerReviews>
    </div>
  );
}
