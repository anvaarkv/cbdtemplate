import BidHistory from '@/components/dashboards/nft/BidHistory'
import FeaturedNFT from '@/components/dashboards/nft/FeaturedNFT'
import Hero from '@/components/dashboards/nft/Hero'
import MarketPlace from '@/components/dashboards/nft/MarketPlace'
import NFTStats from '@/components/dashboards/nft/NFTStats'
import ProductSlider from '@/components/dashboards/nft/ProductSlider'
import RecentNFT from '@/components/dashboards/nft/RecentNFT'
import TopArtwork from '@/components/dashboards/nft/TopArtwork'

const NFT = () => {
  return (
    <div className="grid grid-cols-12 gap-4 xxl:gap-6">
      <Hero />
      <ProductSlider />
      <NFTStats />
      <MarketPlace />
      <FeaturedNFT />
      <BidHistory />
      <RecentNFT />
      <TopArtwork />
    </div>
  )
}

export default NFT
