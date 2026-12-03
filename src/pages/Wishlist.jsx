import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import WishlistTable from "../components/WishlistTable";
import BrandLogos from "../components/BrandLogos";
import Footer from "../components/Footer";

function Wishlist() {
  return (
    <>
      <Header />
      <PageBanner title="Wishlist" />
      <WishlistTable />
      <BrandLogos />
      <Footer />
    </>
  );
}

export default Wishlist;